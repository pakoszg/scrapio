import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/primsa.module';

@Module({
  imports: [PrismaModule],
  providers: [],
  exports: [],
})
export class ListingModule {}
