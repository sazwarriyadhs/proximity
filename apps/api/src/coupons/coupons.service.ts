
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import {
  generateCouponCode,
  getCouponPolicy,
  isPromotionWithinSchedule,
  type PromotionRules,
} from '@proximity/promotion-engine';

type LockedPromotion = {
  id: string;
  name: string;
  status: string;
  merchantStatus: string;
  startsAt: Date | null;
  endsAt: Date | null;
  maxCoupons: number | null;
  issuedCoupons: number;
  locationId: string | null;
  rules: unknown;
};

type LockedCoupon = {
  id: string;
  code: string;
  status: string;
  expiresAt: Date | null;
  promotionId: string;
  promotionName: string;
  promotionStatus: string;
  startsAt: Date | null;
  endsAt: Date | null;
  merchantStatus: string;
  organizationId: string;
};

@Injectable()
export class CouponsService {
  constructor(private readonly prisma: PrismaService) {}

  async claim(promotionId: string, customerRef: string) {
    const customer = customerRef.trim();

    if (!customer || customer.length > 180) {
      throw new BadRequestException(
        'customerRef wajib diisi dan maksimal 180 karakter.',
      );
    }

    if (!/^[0-9a-f-]{36}$/i.test(promotionId)) {
      throw new BadRequestException('ID promosi tidak valid.');
    }

    const result = await this.prisma.$transaction(async (tx) => {
      // Lock promotion row to serialize claims for this promotion.
      const rows = await tx.$queryRaw<LockedPromotion[]>`
        SELECT
          p."id",
          p."name",
          p."status",
          m."status" AS "merchantStatus",
          p."startsAt",
          p."endsAt",
          p."maxCoupons",
          p."issuedCoupons",
          p."locationId",
          p."rules"
        FROM "promotions" p
        INNER JOIN "merchants" m ON m."id" = p."merchantId"
        WHERE p."id" = ${promotionId}::uuid
        FOR UPDATE OF p
      `;

      const promotion = rows[0];

      if (
        !promotion ||
        promotion.status !== 'ACTIVE' ||
        promotion.merchantStatus !== 'ACTIVE'
      ) {
        throw new NotFoundException(
          'Promosi tidak ditemukan atau tidak aktif.',
        );
      }

      const now = new Date();

      if (
        !isPromotionWithinSchedule(
          promotion.startsAt,
          promotion.endsAt,
          now,
        )
      ) {
        throw new ConflictException(
          'Promosi belum dimulai atau sudah berakhir.',
        );
      }

      const policy = getCouponPolicy(
        promotion.rules as PromotionRules | null,
      );

      // Look for a previously issued coupon belonging to this customer.
      const existingCoupons = await tx.promotionCoupon.findMany({
        where: {
          promotionId,
          customerRef: customer,
        },
        orderBy: {
          issuedAt: 'desc',
        },
        take: 1,
        select: {
          id: true,
          code: true,
          status: true,
          issuedAt: true,
          expiresAt: true,
          promotionId: true,
        },
      });

      const existingCoupon = existingCoupons[0];

      if (existingCoupon) {
        const isExpired =
          existingCoupon.status === 'ISSUED' &&
          existingCoupon.expiresAt !== null &&
          existingCoupon.expiresAt.getTime() <= now.getTime();

        if (isExpired) {
          await tx.promotionCoupon.updateMany({
            where: {
              id: existingCoupon.id,
              status: 'ISSUED',
            },
            data: {
              status: 'EXPIRED',
            },
          });

          return {
            expired: true as const,
          };
        }

        if (existingCoupon.status === 'ISSUED') {
          return {
            message: 'Kupon aktif sebelumnya berhasil dipulihkan.',
            recovered: true,
            coupon: existingCoupon,
            promotion: {
              id: promotion.id,
              name: promotion.name,
            },
          };
        }

        if (existingCoupon.status === 'RESERVED') {
          throw new ConflictException(
            'Kupon sedang diproses oleh kasir.',
          );
        }

        throw new ConflictException(
          `Pelanggan sudah pernah menggunakan kupon ini. Status kupon: ${existingCoupon.status}.`,
        );
      }

      // Only new claims consume promotion quota.
      if (
        promotion.maxCoupons !== null &&
        promotion.issuedCoupons >= promotion.maxCoupons
      ) {
        throw new ConflictException(
          'Kuota kupon promosi sudah habis.',
        );
      }

      const code = generateCouponCode('PXM');

      const expiresAt = new Date(
        now.getTime() + policy.validityMinutes * 60_000,
      );

      const coupon = await tx.promotionCoupon.create({
        data: {
          promotionId,
          locationId: promotion.locationId,
          customerRef: customer,
          code,
          status: 'ISSUED',
          issuedAt: now,
          expiresAt,
        },
        select: {
          id: true,
          code: true,
          status: true,
          issuedAt: true,
          expiresAt: true,
          promotionId: true,
        },
      });

      await tx.promotion.update({
        where: {
          id: promotionId,
        },
        data: {
          issuedCoupons: {
            increment: 1,
          },
        },
      });

      return {
        message: 'Kupon berhasil diterbitkan.',
        recovered: false,
        coupon,
        promotion: {
          id: promotion.id,
          name: promotion.name,
        },
      };
    }, {
      maxWait: 15_000,
      timeout: 30_000,
    });

    if ('expired' in result && result.expired) {
      throw new ConflictException(
        'Kupon sebelumnya sudah kedaluwarsa. Klaim baru tidak diizinkan karena batas klaim pelanggan sudah tercapai.',
      );
    }

    return result;
  }

  async findByCode(code: string, organizationIds: string[]) {
    const normalizedCode = code.trim().toUpperCase();

    if (!normalizedCode || normalizedCode.length > 40) {
      throw new BadRequestException('Kode kupon tidak valid.');
    }

    if (organizationIds.length === 0) {
      throw new NotFoundException('Kupon tidak ditemukan.');
    }

    const coupon = await this.prisma.promotionCoupon.findUnique({
      where: {
        code: normalizedCode,
      },
      include: {
        promotion: {
          select: {
            id: true,
            name: true,
            type: true,
            status: true,
            startsAt: true,
            endsAt: true,
            merchant: {
              select: {
                name: true,
                status: true,
                organizationId: true,
              },
            },
          },
        },
      },
    });

    if (
      !coupon ||
      !organizationIds.includes(coupon.promotion.merchant.organizationId)
    ) {
      throw new NotFoundException('Kupon tidak ditemukan.');
    }

    const now = new Date();

    const expired =
      coupon.status === 'ISSUED' &&
      coupon.expiresAt !== null &&
      coupon.expiresAt.getTime() <= now.getTime();

    const status = expired ? 'EXPIRED' : coupon.status;

    if (expired) {
      await this.prisma.promotionCoupon.updateMany({
        where: {
          id: coupon.id,
          status: 'ISSUED',
        },
        data: {
          status: 'EXPIRED',
        },
      });
    }

    const { organizationId: _organizationId, ...merchant } =
      coupon.promotion.merchant;

    return {
      code: coupon.code,
      status,
      issuedAt: coupon.issuedAt,
      expiresAt: coupon.expiresAt,
      promotion: {
        ...coupon.promotion,
        merchant,
      },
    };
  }

  async redeem(
    code: string,
    input: {
      cashierRef: string;
      receiptRef?: string;
    },
    organizationIds: string[],
  ) {
    const normalizedCode = code.trim().toUpperCase();

    if (!normalizedCode || normalizedCode.length > 40) {
      throw new BadRequestException('Kode kupon tidak valid.');
    }

    if (organizationIds.length === 0) {
      throw new NotFoundException('Kupon tidak ditemukan.');
    }

    const result = await this.prisma.$transaction(async (tx) => {
      const rows = await tx.$queryRaw<LockedCoupon[]>`
        SELECT
          c."id",
          c."code",
          c."status",
          c."expiresAt",
          c."promotionId",
          p."name" AS "promotionName",
          p."status" AS "promotionStatus",
          p."startsAt",
          p."endsAt",
          m."status" AS "merchantStatus",
          m."organizationId" AS "organizationId"
        FROM "promotion_coupons" c
        INNER JOIN "promotions" p ON p."id" = c."promotionId"
        INNER JOIN "merchants" m ON m."id" = p."merchantId"
        WHERE c."code" = ${normalizedCode}
        FOR UPDATE OF c
      `;

      const coupon = rows[0];

      if (!coupon) {
        throw new NotFoundException('Kupon tidak ditemukan.');
      }

      if (!organizationIds.includes(coupon.organizationId)) {
        throw new NotFoundException('Kupon tidak ditemukan.');
      }

      if (coupon.status !== 'ISSUED') {
        throw new ConflictException(
          `Kupon tidak dapat digunakan. Status: ${coupon.status}.`,
        );
      }

      const now = new Date();

      if (
        coupon.expiresAt &&
        coupon.expiresAt.getTime() <= now.getTime()
      ) {
        await tx.promotionCoupon.update({
          where: {
            id: coupon.id,
          },
          data: {
            status: 'EXPIRED',
          },
        });

        return {
          expired: true as const,
        };
      }

      if (
        coupon.promotionStatus !== 'ACTIVE' ||
        coupon.merchantStatus !== 'ACTIVE' ||
        !isPromotionWithinSchedule(
          coupon.startsAt,
          coupon.endsAt,
          now,
        )
      ) {
        throw new ConflictException('Promosi sudah tidak aktif.');
      }

      await tx.promotionCoupon.update({
        where: {
          id: coupon.id,
        },
        data: {
          status: 'REDEEMED',
          redeemedAt: now,
        },
      });

      const redemption = await tx.couponRedemption.create({
        data: {
          couponId: coupon.id,
          cashierRef: input.cashierRef,
          receiptRef: input.receiptRef,
          redeemedAt: now,
        },
      });

      return {
        expired: false as const,
        message: 'Kupon berhasil ditukarkan.',
        coupon: {
          code: coupon.code,
          status: 'REDEEMED',
          redeemedAt: now,
        },
        promotion: {
          id: coupon.promotionId,
          name: coupon.promotionName,
        },
        redemption,
      };
    }, {
      maxWait: 15_000,
      timeout: 30_000,
    });

    if (result.expired) {
      throw new ConflictException('Kupon sudah kedaluwarsa.');
    }

    return result;
  }
}


