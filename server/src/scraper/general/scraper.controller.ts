import {
  Controller,
  Get,
  HttpStatus,
  Post,
  Request,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { defaultHandler, GetListRequest } from 'ra-data-simple-prisma';
import { PrismaService } from '../../prisma/prisma.service';
import { Public } from 'src/auth/decorators/public.decorator';
import { Listing } from '@prisma/client';

@Controller('api')
export class ScraperController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Post('*')
  async handler(@Request() req: any, @Res() res: Response) {
    // check if search is present
    if (req.body.params.filter.where) {
      const prismaModule:
        | keyof typeof this.prisma.listingDescription
        | keyof typeof this.prisma.listing = req.body.resource;

      console.log('prismaModule', prismaModule);

      console.log('Search filter', req.body.params.filter.where);

      const searchResult = await this.prisma[prismaModule].findMany(
        req.body.params.filter,
      );

      return res
        .status(HttpStatus.OK)
        .json({ data: searchResult, total: searchResult.length });
    }

    const result = await defaultHandler(req.body, this.prisma);

    return res.status(HttpStatus.OK).json(result);
  }
}
