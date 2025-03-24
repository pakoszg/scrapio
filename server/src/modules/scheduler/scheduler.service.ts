import { Injectable } from '@nestjs/common';
import { Cron, Timeout } from '@nestjs/schedule';
import { HardveraproScraperService } from '../hardverapro/hardverapro.service';
import { DatabaseLogger } from '../logger/logger.service';

@Injectable()
export class SchedulerService {
  private readonly LISTING_COUNT = 10;

  constructor(
    private readonly hardveraproService: HardveraproScraperService,
    private readonly databaseLogger: DatabaseLogger,
  ) {
    this.databaseLogger.setContext(SchedulerService.name);
  }

  @Timeout(10000)
  async runHarveraproScraperOnStart() {
    await this.runHardveraproScraper();
  }

  @Cron('0 */20 * * * *')
  async runHardveraproCron() {
    await this.runHardveraproScraper();
  }

  private async runHardveraproScraper() {
    this.databaseLogger.log('Starting scheduled Hardverapro scraping job');

    try {
      // Macbook Pro listings
      await this.hardveraproService.scrapeHardveraproFromUrl(
        'macbook_pro',
        this.LISTING_COUNT,
      );

      // Macbook Air listings
      await this.hardveraproService.scrapeHardveraproFromUrl(
        'macbook_air',
        this.LISTING_COUNT,
      );

      this.databaseLogger.log(
        'Scheduled Hardverapro scraping job completed successfully',
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      const errorStack = error instanceof Error ? error.stack : undefined;
      this.databaseLogger.error(
        `Scheduled job failed: ${errorMessage}`,
        errorStack,
      );
    }
  }
}
