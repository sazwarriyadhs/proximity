import {
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import { EmailService } from '../email/email.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import * as argon2 from 'argon2';
import { createHash, randomBytes } from 'node:crypto';

const TOKEN_LIFETIME_MS = 30 * 60 * 1000;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly emailService: EmailService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();
    const phone = dto.phone.replace(/[\s().-]/g, '');

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return {
        message:
          'Jika alamat email dapat digunakan, instruksi verifikasi akan dikirim ke alamat tersebut.',
      };
    }

    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
    });

    const rawToken = randomBytes(32).toString('base64url');
    const tokenHash = this.hashToken(rawToken);
    const expiresAt = new Date(Date.now() + TOKEN_LIFETIME_MS);

    let userId: string;

    try {
      const user = await this.prisma.$transaction(async (tx) => {
        const createdUser = await tx.user.create({
          data: {
            email,
            passwordHash,
            fullName: dto.fullName.trim(),
            pendingOrganizationName: dto.organizationName.trim(),
            phone,
            isActive: true,
          },
        });

        await tx.emailVerificationToken.create({
          data: {
            userId: createdUser.id,
            tokenHash,
            expiresAt,
          },
        });

        return createdUser;
      });

      userId = user.id;
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        return {
          message:
            'Jika alamat email dapat digunakan, instruksi verifikasi akan dikirim ke alamat tersebut.',
        };
      }

      throw error;
    }

    try {
      await this.emailService.sendVerificationEmail(
        email,
        dto.fullName.trim(),
        rawToken,
      );
    } catch {
      await this.prisma.user.deleteMany({
        where: {
          id: userId,
          emailVerifiedAt: null,
        },
      });

      throw new ServiceUnavailableException(
        'Email verifikasi belum dapat dikirim. Silakan coba kembali.',
      );
    }

    return {
      message:
        'Pendaftaran diterima. Silakan periksa email Anda untuk melakukan verifikasi dalam 30 menit.',
    };
  }

  async verifyEmail(rawToken: string) {
    if (
      typeof rawToken !== 'string' ||
      rawToken.length < 20 ||
      rawToken.length > 200
    ) {
      throw new BadRequestException('Token verifikasi tidak valid.');
    }

    const tokenHash = this.hashToken(rawToken);
    const now = new Date();

    const tokenRecord =
      await this.prisma.emailVerificationToken.findUnique({
        where: { tokenHash },
        include: { user: true },
      });

    if (
      !tokenRecord ||
      tokenRecord.usedAt ||
      tokenRecord.expiresAt <= now ||
      tokenRecord.user.emailVerifiedAt ||
      !tokenRecord.user.pendingOrganizationName
    ) {
      throw new BadRequestException(
        'Token tidak valid, sudah digunakan, atau telah kedaluwarsa.',
      );
    }

    const organizationName =
      tokenRecord.user.pendingOrganizationName.trim();

    const slugBase =
      organizationName
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 80) || 'organization';

    const slug = `${slugBase}-${randomBytes(4).toString('hex')}`;

    await this.prisma.$transaction(async (tx) => {
      const claimedToken = await tx.emailVerificationToken.updateMany({
        where: {
          id: tokenRecord.id,
          usedAt: null,
          expiresAt: { gt: now },
        },
        data: { usedAt: now },
      });

      if (claimedToken.count !== 1) {
        throw new BadRequestException(
          'Token sudah digunakan atau telah kedaluwarsa.',
        );
      }

      await tx.user.update({
        where: { id: tokenRecord.userId },
        data: {
          emailVerifiedAt: now,
          pendingOrganizationName: null,
        },
      });

      const organization = await tx.organization.create({
        data: {
          name: organizationName,
          slug,
          status: 'PENDING',
        },
      });

      await tx.organizationMembership.create({
        data: {
          organizationId: organization.id,
          userId: tokenRecord.userId,
          role: 'OWNER',
          isActive: true,
        },
      });
    });

    return {
      message:
        'Email berhasil diverifikasi. Organisasi Anda telah dibuat dan menunggu aktivasi.',
    };
  }

  async login(
    dto: LoginDto,
    userAgent?: string,
    ipAddress?: string,
  ) {
    const email = dto.email.trim().toLowerCase();

    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        memberships: {
          where: { isActive: true },
          include: { organization: true },
        },
      },
    });

    if (
      !user ||
      !user.passwordHash ||
      !user.isActive ||
      !user.emailVerifiedAt
    ) {
      throw new UnauthorizedException(
        'Email atau kata sandi tidak benar, atau akun belum diverifikasi.',
      );
    }

    let passwordValid = false;

    try {
      passwordValid = await argon2.verify(user.passwordHash, dto.password);
    } catch {
      passwordValid = false;
    }

    if (!passwordValid || user.memberships.length === 0) {
      throw new UnauthorizedException(
        'Email atau kata sandi tidak benar, atau akun belum memiliki akses organisasi.',
      );
    }

    const rawToken = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await this.prisma.authSession.create({
      data: {
        userId: user.id,
        refreshTokenHash: this.hashToken(rawToken),
        expiresAt,
        userAgent: userAgent?.slice(0, 1000),
        ipAddress: ipAddress?.slice(0, 64),
      },
    });

    return {
      token: rawToken,
      expiresAt,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        memberships: user.memberships.map((membership) => ({
          role: membership.role,
          organization: {
            id: membership.organization.id,
            name: membership.organization.name,
            status: membership.organization.status,
          },
        })),
      },
    };
  }

  async getSession(rawToken: string | undefined) {
    if (!rawToken || rawToken.length > 200) {
      throw new UnauthorizedException('Sesi tidak valid atau telah berakhir.');
    }

    const session = await this.prisma.authSession.findUnique({
      where: { refreshTokenHash: this.hashToken(rawToken) },
      include: {
        user: {
          include: {
            memberships: {
              where: { isActive: true },
              include: { organization: true },
            },
          },
        },
      },
    });

    const now = new Date();

    if (
      !session ||
      session.revokedAt ||
      session.expiresAt <= now ||
      !session.user.isActive ||
      !session.user.emailVerifiedAt ||
      session.user.memberships.length === 0
    ) {
      throw new UnauthorizedException('Sesi tidak valid atau telah berakhir.');
    }

    await this.prisma.authSession.update({
      where: { id: session.id },
      data: { lastUsedAt: now },
    });

    return {
      id: session.user.id,
      fullName: session.user.fullName,
      email: session.user.email,
      memberships: session.user.memberships.map((membership) => ({
        role: membership.role,
        organization: {
          id: membership.organization.id,
          name: membership.organization.name,
          status: membership.organization.status,
        },
      })),
    };
  }

  async logout(rawToken: string | undefined) {
    if (rawToken && rawToken.length <= 200) {
      await this.prisma.authSession.updateMany({
        where: {
          refreshTokenHash: this.hashToken(rawToken),
          revokedAt: null,
        },
        data: { revokedAt: new Date() },
      });
    }

    return { message: 'Anda telah keluar dari PROXIMITY WIFI.' };
  }
  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}



