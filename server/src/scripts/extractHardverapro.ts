import { Prisma } from '../../generated/prisma_client';

import { HardveraproScraperService } from '../modules/hardverapro/hardverapro.service';
import { ScraperService } from '../modules/scraper/scraper.service';
import { ListingsService } from '../modules/listings/listings.service';
import { PrismaService } from '../modules/prisma/prisma.service';
import { DatabaseLogger } from '../modules/logger/logger.service';

export const skipExistingListings = async ({
  scrapedListings,
  listingsService,
}: {
  scrapedListings: Prisma.ScrapedProductCreateInput[];
  listingsService: ListingsService;
}) => {
  const scrapedListingUrls = scrapedListings.map((l) => l.website_url);
  const listingsInDB = await listingsService.getAllUrls(scrapedListingUrls);

  console.log(
    `Skipping saving ${listingsInDB.length} existing listings in database`,
  );

  const remainingListingUrls = scrapedListings.filter(
    (listing) =>
      !listingsInDB.some(
        (dbListing) => dbListing.website_url === listing.website_url,
      ),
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
async function extractHardverapro(
  productType: string,
  numberOfListings: string,
) {
  const prisma = new PrismaService();

  const scraperService = new ScraperService(new DatabaseLogger(prisma));
  const hardveraproScraperService = new HardveraproScraperService(
    scraperService,
    new DatabaseLogger(prisma),
    new ListingsService(prisma, new DatabaseLogger(prisma)),
  );

  try {
    await hardveraproScraperService.scrapeHardveraproFromUrl(
      productType as 'macbook_pro' | 'macbook_air',
      parseInt(numberOfListings),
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
  const productType = process.argv[2] || defaultUrl;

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

  await extractHardverapro(productType, numberOfListings);
})();
