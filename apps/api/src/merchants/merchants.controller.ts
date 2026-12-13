import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { MerchantsService } from './merchants.service.js';

@Controller('merchants')
export class MerchantsController {
  constructor(private readonly merchantsService: MerchantsService) {}

  @Get()
  findAll() {
    return this.merchantsService.findAll();
  }

  @Get(':slug')
  async findBySlug(@Param('slug') slug: string) {
    const merchant = await this.merchantsService.findBySlug(slug);

    if (!merchant) {
      throw new NotFoundException('Merchant tidak ditemukan');
    }

    return merchant;
  }
}
