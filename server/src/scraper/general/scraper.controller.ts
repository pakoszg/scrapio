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

@Controller('api')
export class ScraperController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Post('*')
  async handler(@Request() req: any, @Res() res: Response) {
    const result = await defaultHandler(req.body, this.prisma);

    return res.status(HttpStatus.OK).json(result);
  }
}
