import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { DatabaseLogger } from '../logger/logger.service';

@Injectable()
export class ListingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly logger: DatabaseLogger,
  ) {
    this.logger.setContext(ListingsService.name);
  }

  async create(
    listing: Prisma.ScrapedProductCreateInput,
  ): Promise<Prisma.ScrapedProductCreateInput> {
    this.logger.log(
      `Creating listing ${JSON.stringify(listing)}`,
      JSON.stringify(listing),
    );

    const createdListing = await this.prisma.scrapedProduct.create({
      data: listing,
    });

    return createdListing;
  }

  findMany(urls: string[]) {
    return this.prisma.scrapedProduct.findMany({
      where: { website_url: { in: urls } },
    });
  }
}
