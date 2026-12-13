import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { CouponsController } from './coupons.controller.js';
import { CouponsService } from './coupons.service.js';

@Module({
  imports: [AuthModule],
  controllers: [CouponsController],
  providers: [CouponsService, SessionAuthGuard],
})
export class CouponsModule {}
