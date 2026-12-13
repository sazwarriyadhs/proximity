import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class PromotionsService {
  constructor(private readonly prisma: PrismaService) {}

  findActive() {
    const now = new Date();

    return this.prisma.promotion.findMany({
      where: {
        status: 'ACTIVE',
        AND: [
          {
            OR: [
              { startsAt: null },
              { startsAt: { lte: now } },
            ],
          },
          {
            OR: [
              { endsAt: null },
              { endsAt: { gte: now } },
            ],
          },
        ],
        merchant: {
          status: 'ACTIVE',
        },
      },
      include: {
        merchant: {
          select: {
            id: true,
            name: true,
            slug: true,
            category: true,
          },
        },
        location: {
          select: {
            id: true,
            name: true,
            address: true,
            city: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 50,
    });
  }
}
