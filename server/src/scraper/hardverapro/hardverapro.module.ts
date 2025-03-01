import { Module } from '@nestjs/common';
import { HardveraproScraperService } from './hardverapro.service';
import { ScraperService } from '../general/scraper.service';
import { ScraperModule } from '../general/scraper.module';

@Module({
  controllers: [],
  providers: [HardveraproScraperService],
  exports: [HardveraproScraperService],
  imports: [ScraperModule],
})
export class HardveraproScraperModule {}
