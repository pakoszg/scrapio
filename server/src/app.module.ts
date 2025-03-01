import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/primsa.module';
import { ScraperModule } from './scraper/general/scraper.module';
import { HardveraproScraperModule } from './scraper/hardverapro/hardverapro.module';

@Module({
  imports: [
    UserModule,
    AuthModule,
    PrismaModule,
    ConfigModule.forRoot(),
    ScraperModule,
    HardveraproScraperModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
