import { Controller, Post, Body } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { Prisma } from '@prisma/client';

@Controller('listings')
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Post()
  create(@Body() createListingDto: Prisma.ScrapedProductCreateInput) {
    return this.listingsService.create(createListingDto);
  }
}
