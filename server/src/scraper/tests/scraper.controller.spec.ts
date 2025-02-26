import { writeFileSync } from 'fs';
import { ScraperController, ScraperResult } from '../scraper.controller';
import { join } from 'path';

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
  it('should extract title from listing', async () => {
    const scraper = new ScraperController();

    const scrapedResults = await scraper.scrape(
      'https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html',
    );

    const textScrapedResults = convertToCSV(scrapedResults);

    const path = join(__dirname, 'scraped.csv');
    writeFileSync(path, textScrapedResults, 'utf8');
  });
});
