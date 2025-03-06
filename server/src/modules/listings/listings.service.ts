import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ListingsService {
  private readonly logger = new Logger(ListingsService.name, {
    timestamp: true,
  });

  constructor(private readonly prisma: PrismaService) {}

  create(listing: Prisma.ListingCreateInput) {
    this.logger.log('Creating listing', listing);

    return this.prisma.listing.create({ data: listing });
  }

  findOne(id: string) {
    return this.prisma.listing.findUnique({ where: { id } });
  }
}
