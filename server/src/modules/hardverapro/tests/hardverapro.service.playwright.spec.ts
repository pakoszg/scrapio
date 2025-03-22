// import { Prisma } from '../../../../generated/prisma_client';
// import { test } from 'playwright/test';
// import { HardveraproScraperService } from '../hardverapro.service';
// import { ScraperService } from '../../scraper/scraper.service';
// import { DatabaseLogger } from 'src/modules/logger/logger.service';

// // TODO: Move to separate utility module
// export function convertToCSV(
//   array: Prisma.ScrapedProductCreateInput[],
// ): string {
//   const headers = ['title', 'price', 'location', 'url']; // CSV headers
//   const rows = array.map((obj) => [
//     obj.title,
//     obj.url,
//     obj.website,
//     obj.product_type,
//   ]);

//   // Combine headers and rows into a CSV format
//   const csv = [
//     headers.join(','), // Join headers with commas
//     ...rows.map((row) => row.join(',')), // Join each row with commas
//   ].join('\n'); // Join everything with newline

//   return csv;
// }

// /**
//  * Tests for running playwright with live data if needed.
//  * run tests with `npx playwright test hardverapro.service.spec.ts --debug`
//  */
// test.describe('HardveraproScraperService', () => {
//   let hardveraproScraperService: HardveraproScraperService;

//   test.beforeEach(async () => {
//     const scraperService = new ScraperService(
//       new DatabaseLogger(new PrismaLogger()),
//     );
//     hardveraproScraperService = new HardveraproScraperService(
//       scraperService,
//       new DatabaseLogger(),
//     );
//   });

//   // test to use with an actual listing

//   test.only('get offset numbers', async () => {
//     const offsetNumbers = await hardveraproScraperService.getOffsetNumbers({
//       url: 'https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html',
//     });

//     console.log(offsetNumbers);
//   });

//   // test to use with an actual listing
//   test('extract one listing detail from a URL', async () => {
//     const listing = await hardveraproScraperService.extractListingDetailFromUrl(
//       {
//         url: 'https://hardverapro.hu/apro/macbook_pro_m1_pro_16gb_512ssd_14_hu/friss.html',
//       } as Prisma.ScrapedProductCreateInput,
//     );

//     console.log(listing);
//   });
// });
