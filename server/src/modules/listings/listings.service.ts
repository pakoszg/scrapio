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
    listing: Omit<Prisma.ScrapedProductCreateInput, 'ProductSpecs'>,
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

  async getList(
    {},
    // filter: Prisma.ScrapedProductWhereInput,
    offset: number,
    limit: number,
    orderBy: { field: string; direction: 'asc' | 'desc' },
  ) {
    return this.prisma.scrapedProduct.findMany({
      // where: filter,
      skip: offset,
      take: limit,
      orderBy: {
        [orderBy?.field]: orderBy?.direction,
      },
    });
  }

  async getAllUrls(urls: string[]) {
    return this.prisma.scrapedProduct.findMany({
      where: { website_url: { in: urls } },
    });
  }

  async findUnique(id: string) {
    const listing = await this.prisma.scrapedProduct.findUnique({
      where: {
        id,
      },
    });

    return listing;
  }
}
