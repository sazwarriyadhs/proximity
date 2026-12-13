import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class CouponExpiryService {
  private readonly logger = new Logger(CouponExpiryService.name);

  constructor(private readonly prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async expireExpiredCoupons(): Promise<void> {
    try {
      const expiredCount = await this.prisma.$transaction(
        async (tx) => {
          // App-specific PostgreSQL transaction advisory lock.
          // It prevents multiple API instances from running this job simultaneously.
          const lockResult = await tx.$queryRaw<Array<{ locked: boolean }>>`
            SELECT pg_try_advisory_xact_lock(78120413001::bigint) AS locked
          `;

          if (!lockResult[0]?.locked) {
            return 0;
          }

          const result = await tx.promotionCoupon.updateMany({
            where: {
              status: 'ISSUED',
              expiresAt: {
                lte: new Date(),
              },
            },
            data: {
              status: 'EXPIRED',
            },
          });

          return result.count;
        },
        {
          maxWait: 15000,
          timeout: 30000,
        },
      );

      if (expiredCount > 0) {
        this.logger.log(
          `Automatically expired ${expiredCount} coupon(s).`,
        );
      }
    } catch (error) {
      this.logger.error(
        'Automatic coupon expiry job failed.',
        error instanceof Error ? error.stack : String(error),
      );
    }
  }
}
