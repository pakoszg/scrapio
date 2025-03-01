#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';
import { ScraperController } from '../scraper/scraper.controller';

/**
 * Extracts hardverapo data from a given index pageURL and writes it to a file.
 * Example URL: https://hardverapro.hu/aprok/notebook/apple/ibook_powerbook/index.html
 * @param url - The URL to extract data from.
 */
async function extractHardverapo(url: string) {
  const scraperController = new ScraperController();

  try {
    console.log('Starting Hardverapo data extraction...');

    const listingUrls = await scraperController.extractHardveraproListingUrls({
      url,
    });

    // TODO: Skip existing listings

    // TODO: Allow adding an extraction limit
    const listingDetails = await scraperController.extractListingDetailFromUrl(
      listingUrls[0],
    );

    fs.writeFileSync(
      path.resolve(__dirname, 'hardverapo-data.json'),
      JSON.stringify(listingDetails, null, 2),
    );

    console.log('Data extraction completed successfully!');

    process.exit(0);
  } catch (error) {
    console.error('Error during extraction:', error);
    process.exit(1);
  }
}

(async () => {
  const defaultUrl =
    'https://hardverapro.hu/aprok/notebook/apple/macbook_pro/index.html';
  const url = process.argv[2] || defaultUrl;

  if (!process.argv[2]) {
    console.log(`No URL provided. Using default URL: ${defaultUrl}`);
  }
  await extractHardverapo(url);
})();
