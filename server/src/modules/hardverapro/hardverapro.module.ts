import { Module } from '@nestjs/common';
import { HardveraproScraperService } from './hardverapro.service';
import { ScraperModule } from '../scraper/scraper.module';
import { ListingsModule } from '../listings/listings.module';
@Module({
  controllers: [],
  providers: [HardveraproScraperService],
  exports: [HardveraproScraperService],
  imports: [ScraperModule, ListingsModule],
})
export class HardveraproScraperModule {}
