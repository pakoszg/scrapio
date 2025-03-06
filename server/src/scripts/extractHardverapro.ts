#!/usr/bin/env node

import * as fs from 'fs';
import * as path from 'path';
import PromisePool from '@supercharge/promise-pool';
import { Prisma } from '@prisma/client';

import { HardveraproScraperService } from '../modules/hardverapro/hardverapro.service';
import { ScraperService } from '../modules/scraper/scraper.service';
import { ListingsService } from '../modules/listings/listings.service';
import { PrismaService } from '../modules/prisma/prisma.service';

export const skipExistingListings = async ({
  scrapedListings,
  listingsService,
}: {
  scrapedListings: Prisma.ListingCreateInput[];
  listingsService: ListingsService;
}) => {
  const scrapedListingUrls = scrapedListings.map((l) => l.url);
  const listingsInDB = await listingsService.findMany(scrapedListingUrls);

  console.log(
    `Skipping saving ${listingsInDB.length} existing listings in database`,
  );

  const remainingListingUrls = scrapedListings.filter(
    (listing) =>
      !listingsInDB.some((dbListing) => dbListing.url === listing.url),
  );

  return remainingListingUrls;
};

/**
 * Extracts hardverapo data from a given index pageURL and writes it to a file.
 *
 * How to run:
 * ts-node src/scripts/extractHardverapro.ts https://hardverapro.hu/aprok/notebook/apple/macbook_air/index.html 2
 * @param url - The URL to extract data from.
 * @param numberOfListings - The number of listings to extract from the total listings.
 */
async function extractHardverapro(url: string, numberOfListings: string) {
  const iterations = new Array<number>(parseInt(numberOfListings));

  const scraperService = new ScraperService();
  const hardveraproScraperService = new HardveraproScraperService(
    scraperService,
  );
  const prisma = new PrismaService();
  const listingsService = new ListingsService(prisma);
  const outputFilePath = path.resolve(__dirname, 'hardverapro-data.json');

  // Initialize the output file if it doesn't exist
  if (!fs.existsSync(outputFilePath)) {
    fs.writeFileSync(outputFilePath, '[]');
  }

  try {
    console.log('Starting Hardverapo data extraction...');
    const scrapedListings =
      await hardveraproScraperService.extractHardveraproListingUrls({
        url,
        website: 'hardverapro.hu',
        productType: 'macbook',
      });

    const remainingListingUrls = await skipExistingListings({
      scrapedListings,
      listingsService,
    });

    console.log(remainingListingUrls[0]);

    console.log(
      `Attempt saving ${numberOfListings} listings from remaining ${remainingListingUrls.length}.`,
    );

    await PromisePool.for(iterations)
      .withConcurrency(1)
      .handleError((error) => {
        console.error('Error processing listing:', error);
      })
      .process(async (_, index) => {
        if (!remainingListingUrls[index]) {
          console.log(`No listing found at index ${index}`);
          return;
        }

        const currentListing = remainingListingUrls[index];
        console.log(
          `Processing listing ${index + 1}/${iterations.length}: ${currentListing.url}`,
        );

        const listingDetails =
          await hardveraproScraperService.extractListingDetailFromUrl(
            currentListing,
          );

        console.log(
          `Extracted details for ${listingDetails.url}, attempting to save...`,
        );

        // Log the listing details to check for missing required fields
        console.log(
          'Listing details:',
          JSON.stringify({
            url: listingDetails.url,
            title: listingDetails.title,
          }),
        );

        await listingsService.create(listingDetails);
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
  const url = process.argv[2] || defaultUrl;

  if (!process.argv[2]) {
    console.log(`No URL provided. Using default URL: ${defaultUrl}`);
  }

  let numberOfListings = process.argv[3];

  if (!numberOfListings) {
    numberOfListings = '5';
  }

  if (isNaN(parseInt(numberOfListings))) {
    console.log('Number of listings must be a number');
    process.exit(1);
  }

  await extractHardverapro(url, numberOfListings);
})();
