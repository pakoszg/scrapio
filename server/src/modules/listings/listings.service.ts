import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ListingsService {
  private readonly logger = new Logger(ListingsService.name, {
    timestamp: true,
  });

  constructor(private readonly prisma: PrismaService) {}

  async create(
    listing: Prisma.ListingCreateInput,
  ): Promise<Prisma.ListingCreateInput> {
    this.logger.log('Creating listing', listing);

    const createdListing = await this.prisma.listing.create({ data: listing });

    return createdListing;
  }

  findMany(urls: string[]) {
    return this.prisma.listing.findMany({ where: { url: { in: urls } } });
  }
}
