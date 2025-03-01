#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';
import { ScraperController } from '../scraper/scraper.controller';

async function extractHardverapo(url: string) {
  const scraperController = new ScraperController();

  try {
    console.log('Starting Hardverapo data extraction...');

    const listingUrls = await scraperController.extractHardveraproListingUrls({
      url,
    });

    const listingDetails =
      await scraperController.extractListingDetailFromUrls(listingUrls);

    fs.writeFileSync(
      path.resolve(__dirname, '../../data/hardverapo-data.json'),
      JSON.stringify(listingDetails, null, 2),
    );

    console.log('Data extraction completed successfully!');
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
