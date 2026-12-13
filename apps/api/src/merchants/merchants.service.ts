import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class MerchantsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.merchant.findMany({
      where: {
        status: 'ACTIVE',
      },
      include: {
        locations: {
          where: {
            status: 'ACTIVE',
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  findBySlug(slug: string) {
    return this.prisma.merchant.findFirst({
      where: {
        slug,
        status: 'ACTIVE',
      },
      include: {
        locations: {
          where: {
            status: 'ACTIVE',
          },
        },
      },
    });
  }
}
