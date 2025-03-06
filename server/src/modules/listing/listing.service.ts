import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  ConflictException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';

export class ListingService {
  private readonly logger = new Logger(ListingService.name, {
    timestamp: true,
  });

  constructor(private readonly prisma: PrismaService) {}

  async createListing(listing: Prisma.ListingCreateInput) {
    this.logger.log('Creating listing', listing);

    try {
      return this.prisma.listing.create({
        data: listing,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('Listing already exists');
        }
      }
      throw new InternalServerErrorException('Error creating listing');
    }
  }
}
