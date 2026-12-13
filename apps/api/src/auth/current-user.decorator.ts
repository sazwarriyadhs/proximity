import {
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';
import type { Request } from 'express';

export interface CashierUserContext {
  userId: string;
  fullName: string;
  email: string;
  organizationIds: string[];
}

interface AuthenticatedRequest extends Request {
  cashierUser: CashierUserContext;
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): CashierUserContext => {
    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    return request.cashierUser;
  },
);
