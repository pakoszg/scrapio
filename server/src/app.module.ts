import { Module } from '@nestjs/common';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './modules/prisma/prisma.service';
import { PrismaModule } from './modules/prisma/primsa.module';
import { ScraperModule } from './modules/scraper/scraper.module';
import { HardveraproScraperModule } from './modules/hardverapro/hardverapro.module';
import { ArticlesModule } from './articles/articles.module';

@Module({
  imports: [
    UserModule,
    AuthModule,
    PrismaModule,
    ConfigModule.forRoot(),
    ScraperModule,
    HardveraproScraperModule,
    ArticlesModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
