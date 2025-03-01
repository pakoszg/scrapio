import { writeFileSync } from 'fs';
import { ScraperController } from '../hardverapro.service';
import { join } from 'path';
import { Prisma } from '@prisma/client';
import { test } from 'playwright/test';

function convertToCSV(array: Prisma.ListingCreateInput[]): string {
  const headers = ['title', 'price', 'location', 'url']; // CSV headers
  const rows = array.map((obj) => [
    obj.title,
    obj.url,
    obj.website,
    obj.product_type,
  ]);

  // Combine headers and rows into a CSV format
  const csv = [
    headers.join(','), // Join headers with commas
    ...rows.map((row) => row.join(',')), // Join each row with commas
  ].join('\n'); // Join everything with newline

  return csv;
}

/**
 * Tests for running playwright with live data if needed.
 * run tests with `npx playwright test scraper.controller.spec.ts --debug`
 */
test.describe('ScraperController', () => {
  let scraperController: ScraperController;

  test.beforeEach(() => {
    scraperController = new ScraperController();
  });

  test('getNextOffsetNumber', async ({ page }) => {
    const offsetNumber = await scraperController.getNextOffsetNumber(
      'https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html',
      page,
    );

    expect(offsetNumber).toEqual('100');
  });

  test.describe('extractHardveraproListingUrls', () => {
    test('should extract the correct data from HTML', async ({ page }) => {
      const results = await scraperController.extractHardveraproListingUrls({
        url: 'https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html',
      });

      const textScrapedResults = convertToCSV(results.flat());

      const path = join(__dirname, 'scraped.csv');
      writeFileSync(path, textScrapedResults, 'utf8');
    });
  });

  test('getHardveraproPageData', async ({ page }) => {
    const results = await scraperController.extractPageListings({
      url: 'https://hardverapro.hu/apro/macbook_pro_14_m3_pro_18_512_100_akku/friss.html',
      page,
    });

    const textScrapedResults = convertToCSV(results);

    const path = join(__dirname, 'scraped.csv');
    writeFileSync(path, textScrapedResults, 'utf8');
  });

  test.describe('extractListingDetailsFromUrl', () => {
    test('should extract the correct details from HTML', async () => {
      const result = await scraperController.extractListingDetailFromUrl({
        url: 'https://hardverapro.hu/apro/macbook_pro_m1_pro_16gb_512ssd_14_hu/friss.html',
        title: 'Macbook Pro M1 Pro 16GB 512SSD 14"',
        website: 'hardverapro',
        product_type: 'macbook',
      });

      expect(result).toEqual(
        'Eladó egy Macbook Pro M1 Pro processzorral, 14" méretben 16Gb memóriával és 512GB háttértárolóval, magyar billentyűzettel.A laptop jó állapotban van, a 2 apróbb ütődés van a kereten, csatolok képet.',
      );
    });
  });
});
