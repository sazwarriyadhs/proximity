import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { readSessionCookie } from './session-cookie.js';
import type { CashierUserContext } from './current-user.decorator.js';

interface AuthenticatedRequest extends Request {
  cashierUser: CashierUserContext;
}

const CASHIER_ROLES = new Set([
  'OWNER',
  'ADMIN',
  'MANAGER',
  'CASHIER',
]);

@Injectable()
export class SessionAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    const token = readSessionCookie(request);

    if (!token) {
      throw new UnauthorizedException('Silakan masuk terlebih dahulu.');
    }

    const user = await this.authService.getSession(token);

    const eligibleMemberships = user.memberships.filter(
      (membership) =>
        CASHIER_ROLES.has(membership.role) &&
        membership.organization.status === 'ACTIVE',
    );

    const organizationIds = [
      ...new Set(
        eligibleMemberships.map(
          (membership) => membership.organization.id,
        ),
      ),
    ];

    if (organizationIds.length === 0) {
      throw new ForbiddenException(
        'Akun tidak memiliki akses operasional kasir.',
      );
    }

    request.cashierUser = {
      userId: user.id,
      fullName: user.fullName,
      email: user.email,
      organizationIds,
    };

    return true;
  }
}
