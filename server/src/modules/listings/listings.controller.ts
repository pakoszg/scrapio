import { Controller, Post, Body, Get, Query, Param } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { Prisma } from '@prisma/client';
import { Public } from '../auth/decorators/public.decorator';

@Controller('listings')
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Post()
  create(@Body() createListingDto: Prisma.ScrapedProductCreateInput) {
    return this.listingsService.create(createListingDto);
  }

  @Public()
  @Get()
  getList(
    @Query('filter') filter: Prisma.ScrapedProductWhereInput,
    @Query('offset') offset: number,
    @Query('limit') limit: number,
    @Query('orderBy') orderBy: { field: string; direction: 'asc' | 'desc' },
  ) {
    return this.listingsService.getList(filter, offset, limit, orderBy);
  }

  @Public()
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.listingsService.findUnique(id);
  }
}
