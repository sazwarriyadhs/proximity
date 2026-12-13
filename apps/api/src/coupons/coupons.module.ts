import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { CouponsController } from './coupons.controller.js';
import { CouponsService } from './coupons.service.js';
import { CouponExpiryService } from './coupon-expiry.service.js';

@Module({
  imports: [AuthModule],
  controllers: [CouponsController],
  providers: [
    CouponsService,
    CouponExpiryService,
    SessionAuthGuard,
  ],
})
export class CouponsModule {}
