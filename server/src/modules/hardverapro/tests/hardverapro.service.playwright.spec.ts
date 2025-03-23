import { test } from 'playwright/test';
import { HardveraproScraperService } from '../hardverapro.service';
import { ScraperService } from '../../scraper/scraper.service';
import { DatabaseLogger } from 'src/modules/logger/logger.service';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { ListingsService } from 'src/modules/listings/listings.service';

/**
 * Tests for running playwright with live data if needed.
 * run tests with `npx playwright test hardverapro.service.spec.ts --debug`
 */
test.describe('HardveraproScraperService', () => {
  let hardveraproScraperService: HardveraproScraperService;

  test.beforeEach(async () => {
    const scraperService = new ScraperService(
      new DatabaseLogger(new PrismaService()),
    );
    hardveraproScraperService = new HardveraproScraperService(
      scraperService,
      new DatabaseLogger(new PrismaService()),
      new ListingsService(
        new PrismaService(),
        new DatabaseLogger(new PrismaService()),
      ),
    );
  });

  // test to use with an actual listing

  test('get offset numbers', async () => {
    const offsetNumbers = await hardveraproScraperService.getOffsetNumbers({
      url: 'https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html',
    });

    console.log(offsetNumbers);
  });

  // test to use with an actual listing
  test.only('extract one listing detail from a URL', async () => {
    const listing = await hardveraproScraperService.scrapeHardveraproFromUrl(
      'macbook_pro',
      1,
    );

    console.log(listing);
  });
});
