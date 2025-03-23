import { Injectable } from '@nestjs/common';
import { Prisma } from '../../../generated/prisma_client';
import PromisePool from '@supercharge/promise-pool';
import { chromium, Page } from 'playwright';
import { ExtractHardveraproListingsParams } from './dto/ExtractHardverapro.dto';
import { ScraperService } from '../scraper/scraper.service';
import { DatabaseLogger } from '../logger/logger.service';
import { ListingsService } from '../listings/listings.service';

const titleExcludedWords: (string | RegExp)[] = [
  new RegExp('(hib[áa]s)', 'i'), // hibás, hibas
  new RegExp('(alkatr[ée]sz)', 'i'), // alkatrész, alkatresz
  new RegExp('(f[ée]lkonfig)', 'i'), // félkonfig, felkonfig
  new RegExp('(felv[áa]s[áa]rl[áa]s)', 'i'), // felvásárlás
  new RegExp('(felv[áa]s[áa]rl[áa]sa)', 'i'), // felvásárlása
  new RegExp('(cser[ée]ln[ée]m)', 'i'), // cserélném
  new RegExp('(el[oő]resorolva)', 'i'), // előresorolva
  'csere',
  'keresek',
  'elkelt',
  'jegelve',
  'eladva',
  'darab',
];

const privacyPolicySelector = "button:has-text('Elfogadom')";
const listingSelector = 'li.media';
const descriptionSelector = 'div.uad-content > div';
const priceSelector = '.uad-details > div:nth-child(1) > h2';
const locationSelector = '.uad-time-location > span:nth-child(1)';
const titleSelector = '.uad-col.uad-col-title h1 a';
const listingUrlSelector = 'a.uad-image';
const postedAtSelector = 'span[data-original-title="Feladás időpontja"]';
const offsetNumberSelector = 'li.dropdown.nav-pager > a';
const imageUrlSelector = '#uad-images-carousel > div > div > a > img';
@Injectable()
export class HardveraproScraperService {
  constructor(
    private readonly scraperService: ScraperService,
    private readonly logger: DatabaseLogger,
    private readonly listingsService: ListingsService,
  ) {
    this.logger.setContext(HardveraproScraperService.name);
  }

  /**
   * Extracts hardverapro listings from a given URL and saves them to the database
   * @param url - The URL of the hardverapro page to extract listings from
   * @param numberOfListings - The number of listings to extract
   * @returns A promise that resolves to the number of listings extracted
   */
  public async scrapeHardveraproFromUrl(
    productType: 'macbook_pro' | 'macbook_air',
    numberOfListings: number,
  ) {
    const iterations = new Array<number>(numberOfListings);
    const HARDVERAPRO_URL = `https://hardverapro.hu/aprok/notebook/apple/${productType}/index.html`;
    this.logger.log(
      `Starting Hardverapo data extraction, ${numberOfListings} listings from ${HARDVERAPRO_URL}`,
    );

    try {
      const scrapedListings = await this.extractHardveraproListingUrls({
        url: HARDVERAPRO_URL,
        productType,
      });

      const remainingListingUrls =
        await this.listingsService.skipExistingListings(scrapedListings);

      this.logger.log(
        `Attempt saving ${numberOfListings} listings from remaining ${remainingListingUrls.length}.`,
      );

      await PromisePool.for(iterations)
        .withConcurrency(1)
        .handleError((error) => {
          this.logger.error(
            `Error processing listing: ${error}`,
            JSON.stringify(error),
          );
        })
        .process(async (_, index) => {
          if (!remainingListingUrls[index]) {
            console.log(`No listing found at index ${index}`);
            return;
          }

          const currentListing = remainingListingUrls[index];
          this.logger.log(
            `Processing listing ${index + 1}/${iterations.length}: ${currentListing.website_url}`,
          );

          const listingDetails = await this.extractListingDetailFromUrl({
            ...currentListing,
            ProductSpecs: {
              create: [],
            },
          });

          await this.listingsService.create(listingDetails);
        });

      this.logger.log('Data extraction completed successfully!');
    } catch (error) {
      this.logger.error(`Error during extraction: ${error}`);
    }
  }

  public async getNextOffsetNumber(
    url: string,
    page: Page,
    selector: string,
  ): Promise<string> {
    await page.goto(url);

    await this.scraperService.acceptPrivacyPolicyPopup(
      page,
      privacyPolicySelector,
    );

    await this.scraperService.waitForSelector(page, selector);

    const highestOffsetNumber =
      await this.scraperService.extractOffsetNumberString(page, selector);

    return highestOffsetNumber;
  }

  public async getOffsetNumbers({ url }: { url: string }): Promise<string[]> {
    const urlObject = new URL(url);
    const initialOffset = '0';
    urlObject.searchParams.set('offset', initialOffset);
    let offsetStringArray: string[] = [initialOffset];

    while (true) {
      const urlWithOffset = urlObject.toString();
      const browser = await chromium.launch({
        headless: true,
      });
      const page = await browser.newPage();

      const nextOffsetNumber = await this.getNextOffsetNumber(
        urlWithOffset,
        page,
        offsetNumberSelector,
      );

      const isOffsetNumberAlreadyInArray =
        offsetStringArray.includes(nextOffsetNumber);

      const offsetDivisibleBy100 = parseInt(nextOffsetNumber) % 100 === 0;

      if (isOffsetNumberAlreadyInArray || !offsetDivisibleBy100) {
        break;
      }

      this.logger.log(
        `Found next offset number: ${nextOffsetNumber}`,
        nextOffsetNumber,
      );

      urlObject.searchParams.set('offset', nextOffsetNumber);
      offsetStringArray.push(nextOffsetNumber);
    }

    this.logger.log(
      `Found following offset numbers: ${JSON.stringify(offsetStringArray)}`,
      JSON.stringify(offsetStringArray),
    );

    return offsetStringArray;
  }

  /**
   * Extracts all listing URLs from a hardverapro page
   * @param url - The URL of an hardverapro index.html page
   * @returns An array of Listing objects
   */
  public async extractHardveraproListingUrls({
    url,
    productType,
  }: {
    url: string;
    productType: string;
  }): Promise<Prisma.ScrapedProductCreateInput[]> {
    const pageOffsetNumbers = await this.getOffsetNumbers({ url });

    const { results } = await PromisePool.for(pageOffsetNumbers)
      .withConcurrency(1)
      .handleError((error) => {
        this.logger.error(
          `Error processing offset number: ${error}`,
          JSON.stringify(error),
        );
      })
      .process(async (offsetNumber) => {
        const urlObject = new URL(url);
        urlObject.searchParams.set('offset', offsetNumber);
        const urlWithOffset = urlObject.toString();

        const browser = await chromium.launch({ headless: true }); // Set headless to false for debugging
        const page = await browser.newPage();

        await this.scraperService.waitForTimeout(page, 1000);

        const results = await this.scraperService.extractPageListings({
          url: urlWithOffset,
          page,
          listingSelector,
          titleSelector,
          titleExcludedWords,
          listingUrlSelector,
          productType,
        });

        this.logger.log(
          `Extracted ${results.length} listings with offset ${offsetNumber}`,
          JSON.stringify(results),
        );

        await page.close();
        await browser.close();

        return results;
      });

    const flatResults = results.flat();

    this.logger.log(`Extracted total ${flatResults.length} listings`);

    return flatResults;
  }

  public async extractListingDetailFromUrl(
    listing: Prisma.ScrapedProductCreateInput,
  ): Promise<Prisma.ScrapedProductCreateInput> {
    this.logger.log(
      `Starting to extract details from ${listing.website_url}`,
      JSON.stringify(listing),
    );

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto(listing.website_url);

    await this.scraperService.waitForTimeout(page, 1000);

    // Try to press privacy policy dialog confirm if it exists
    await this.scraperService.acceptPrivacyPolicyPopup(
      page,
      privacyPolicySelector,
    );

    const description = await this.scraperService.extractDescription(
      page,
      descriptionSelector,
    );
    const price = await this.scraperService.extractPrice(page, priceSelector);
    const location = await this.scraperService.extractLocation(
      page,
      locationSelector,
    );
    const imageUrl = await this.scraperService.extractImageUrl(
      page,
      imageUrlSelector,
    );
    const postedAt = await this.scraperService.extractPostedAt(
      page,
      postedAtSelector,
    );
    await page.close();
    await browser.close();

    const listingDescription: Prisma.ScrapedProductCreateInput = {
      ...listing,
      description,
      image_url: imageUrl,
      price,
      location,
      posted_at: postedAt,
    };

    this.logger.log(
      `Extracted details from listing.`,
      JSON.stringify({
        url: listingDescription.website_url,
        title: listingDescription.title,
      }),
    );

    return listingDescription;
  }

  public async extractHardveraproListings({
    url,
    productType,
    numberOfListings,
  }: ExtractHardveraproListingsParams) {
    const iterations = new Array<number>(parseInt(numberOfListings));

    this.logger.log('Starting Hardverapo data extraction...');
    const listingUrls = await this.extractHardveraproListingUrls({
      url,
      productType,
    });

    // TODO: Query DB for existing listings
    const remainingListingUrls = listingUrls;

    this.logger.log(
      `Attempt saving ${numberOfListings} listings from remaining listings.`,
    );

    await PromisePool.for(iterations)
      .withConcurrency(1)
      .process(async (_, index) => {
        const currentListing = remainingListingUrls[index];
        const listingDetails =
          await this.extractListingDetailFromUrl(currentListing);

        // TODO: Save to DB
        return listingDetails;
      });

    this.logger.log('Data extraction completed successfully!');
  }
}
