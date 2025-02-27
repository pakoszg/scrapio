import { readFileSync, writeFileSync } from 'fs';
import { ScraperController, ScraperResult } from '../scraper.controller';
import { join } from 'path';
import { Test, TestingModule } from '@nestjs/testing';

function convertToCSV(array: ScraperResult[]): string {
  const headers = ['title', 'price', 'location', 'url']; // CSV headers
  const rows = array.map((obj) => [
    obj.title,
    obj.price,
    obj.location,
    obj.url,
  ]);

  // Combine headers and rows into a CSV format
  const csv = [
    headers.join(','), // Join headers with commas
    ...rows.map((row) => row.join(',')), // Join each row with commas
  ].join('\n'); // Join everything with newline

  return csv;
}

describe('ScraperController', () => {
  let scraperController: ScraperController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScraperController],
    }).compile();

    scraperController = module.get<ScraperController>(ScraperController);
  });

  describe('getNextOffsetNumber', () => {
    it('should extract the correct offset number from HTML', async () => {
      const expectedOffset = '100';
      const html = readFileSync(join(__dirname, 'mock.html'), 'utf8');
      const offsetNumber = scraperController.getNextOffsetNumber(html);

      expect(offsetNumber).toEqual(expectedOffset);
    });
  });

  // Test with live data.
  describe('getOffsetNumbers', () => {
    it('should extract the correct offset numbers from HTML', async () => {
      const expectedOffsetNumbers = ['0', '100', '200', '222'];
      const offsetNumbers = await scraperController.getOffsetNumbers({
        url: 'https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html',
      });

      expect(offsetNumbers).toEqual(expectedOffsetNumbers);
    });
  });

  describe('extractHardveraproData', () => {
    it('should extract the correct data from HTML', async () => {
      const results = await scraperController.extractHardveraproTitleAndUrls({
        url: 'https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html',
      });

      const textScrapedResults = convertToCSV(results.flat());

      const path = join(__dirname, 'scraped.csv');
      writeFileSync(path, textScrapedResults, 'utf8');
    });
  });

  describe.only('extractPageDetailsFromUrls', () => {
    it('should extract the correct details from HTML', async () => {
      const [result] = await scraperController.extractPageDetailsFromUrls([
        {
          url: 'https://hardverapro.hu/apro/macbook_pro_m1_pro_16gb_512ssd_14_hu/friss.html',
          title: 'Macbook Pro M1 Pro 16GB 512SSD 14"',
          price: 1000000,
          location: 'Budapest',
        },
      ]);

      expect(result).toEqual(
        'Eladó egy Macbook Pro M1 Pro processzorral, 14" méretben 16Gb memóriával és 512GB háttértárolóval, magyar billentyűzettel.A laptop jó állapotban van, a 2 apróbb ütődés van a kereten, csatolok képet.',
      );
    });
  });
});
