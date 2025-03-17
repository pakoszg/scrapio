import { Controller, HttpStatus, Post, Request, Res } from '@nestjs/common';
import { Response } from 'express';
import { defaultHandler } from 'ra-data-simple-prisma';

import { Public } from '../auth/decorators/public.decorator';
import { PrismaService } from '../prisma/prisma.service';

@Controller('api')
export class ScraperController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Post('*path')
  async handler(@Request() req: any, @Res() res: Response) {
    // check if search is present
    if (req.body?.params?.filter?.where) {
      const prismaModule: keyof typeof this.prisma.scrapedProduct =
        req.body.resource;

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
