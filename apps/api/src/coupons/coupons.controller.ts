import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { CashierUserContext } from '../auth/current-user.decorator.js';
import { SessionAuthGuard } from '../auth/session-auth.guard.js';
import { CouponsService } from './coupons.service.js';
import {
  ClaimCouponDto,
  RedeemCouponDto,
} from './coupons.dto.js';

@Controller()
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}

  // Tetap publik untuk pelanggan Captive Portal.
  @Post('promotions/:id/claim')
  claim(
    @Param('id') promotionId: string,
    @Body() body: ClaimCouponDto,
  ) {
    return this.couponsService.claim(promotionId, body.customerRef);
  }

  // Khusus kasir yang sudah terautentikasi.
  @UseGuards(SessionAuthGuard)
  @Get('coupons/:code')
  findByCode(
    @Param('code') code: string,
    @CurrentUser() user: CashierUserContext,
  ) {
    return this.couponsService.findByCode(
      code,
      user.organizationIds,
    );
  }

  // Identitas kasir berasal dari sesi, bukan request browser.
  @UseGuards(SessionAuthGuard)
  @Post('coupons/:code/redeem')
  redeem(
    @Param('code') code: string,
    @Body() body: RedeemCouponDto,
    @CurrentUser() user: CashierUserContext,
  ) {
    return this.couponsService.redeem(
      code,
      {
        cashierRef: user.userId,
        receiptRef: body.receiptRef,
      },
      user.organizationIds,
    );
  }
}
