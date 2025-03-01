#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';
import { ScraperController } from '../scraper/scraper.controller';
import PromisePool from '@supercharge/promise-pool';

/**
 * Extracts hardverapo data from a given index pageURL and writes it to a file.
 * Example URL: https://hardverapro.hu/aprok/notebook/apple/ibook_powerbook/index.html
 * @param url - The URL to extract data from.
 */
async function extractHardverapro(url: string, numberOfListings: string) {
  const iterations = new Array<number>(parseInt(numberOfListings));
  const scraperController = new ScraperController();
  const outputFilePath = path.resolve(__dirname, 'hardverapro-data.json');

  // Initialize the output file if it doesn't exist
  if (!fs.existsSync(outputFilePath)) {
    fs.writeFileSync(outputFilePath, '[]');
  }

  try {
    console.log('Starting Hardverapo data extraction...');

    const listingUrls = await scraperController.extractHardveraproListingUrls({
      url,
    });

    // Skip existing listings

    await PromisePool.for(iterations)
      .withConcurrency(1)
      .process(async (_, index) => {
        const listingDetails =
          await scraperController.extractListingDetailFromUrl(
            listingUrls[index],
          );

        // Read current data synchronously to avoid race conditions
        try {
          const data = fs.readFileSync(outputFilePath, 'utf8');
          let jsonArray = JSON.parse(data || '[]');
          jsonArray.push(listingDetails);

          fs.writeFileSync(outputFilePath, JSON.stringify(jsonArray, null, 2));
        } catch (error) {
          console.error(`Error updating data file: ${error}`);
        }
      });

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
  let numberOfListings = process.argv[2];

  if (!numberOfListings) {
    numberOfListings = '5';
  }

  if (isNaN(parseInt(numberOfListings))) {
    console.log('Number of listings must be a number');
    process.exit(1);
  }

  const url = process.argv[3] || defaultUrl;

  if (!process.argv[2]) {
    console.log(`No URL provided. Using default URL: ${defaultUrl}`);
  }

  await extractHardverapro(url, numberOfListings);
})();
