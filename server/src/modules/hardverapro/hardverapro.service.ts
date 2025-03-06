import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import PromisePool from '@supercharge/promise-pool';
import { chromium, Page } from 'playwright';
import { ExtractHardveraproListingsParams } from './dto/ExtractHardverapro.dto';
import { ScraperService } from '../scraper/scraper.service';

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
const descriptionSelector = 'div.uad > div.uad-content > div > p';
const priceSelector = '.uad-details > div:nth-child(1) > h2';
const locationSelector = '.uad-time-location > span:nth-child(1)';
const titleSelector = '.uad-col.uad-col-title h1 a';
const listingUrlSelector = 'a.uad-image';
const postedAtSelector =
  '.uad-time-location.align-items-center > span:nth-child(2)';
const offsetNumberSelector = 'li.dropdown.nav-pager > a';

@Injectable()
export class HardveraproScraperService {
  private readonly logger = new Logger(HardveraproScraperService.name, {
    timestamp: true,
  });

  constructor(private readonly scraperService: ScraperService) {}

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

    const higherOffsetNumber =
      await this.scraperService.extractOffsetNumberString(page, selector);

    return higherOffsetNumber;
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
        'getOffsetNumbers() found next offset number:',
        nextOffsetNumber,
      );

      urlObject.searchParams.set('offset', nextOffsetNumber);
      offsetStringArray.push(nextOffsetNumber);
    }

    this.logger.log(
      'getOffsetNumbers() found following offset numbers:',
      offsetStringArray.join(', '),
    );

    return offsetStringArray;
  }

  /**
   * Extracts the listing URLs from a hardverapro page
   * @param url - The URL of an hardverapro index.html page
   * @returns An array of Listing objects
   */
  public async extractHardveraproListingUrls({
    url,
    website,
    productType,
  }: {
    url: string;
    website: string;
    productType: string;
  }): Promise<Prisma.ListingCreateInput[]> {
    const pageOffsetNumbers = await this.getOffsetNumbers({ url });

    const { results } = await PromisePool.for(pageOffsetNumbers)
      .withConcurrency(1)
      .handleError((error) => {
        console.error('Error processing offset number', error);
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
          website,
          productType,
        });

        this.logger.log(
          `extractPageListings() extracted ${results.length} listings with offset ${offsetNumber}`,
        );

        await page.close();
        await browser.close();

        return results;
      });

    const flatResults = results.flat();

    this.logger.log(
      `extractHardveraproListingUrls() extracted total ${flatResults.length} listings`,
    );

    return flatResults;
  }

  public async extractListingDetailFromUrl(
    listing: Prisma.ListingCreateInput,
  ): Promise<Partial<Prisma.ListingCreateInput>> {
    this.logger.log(
      `extractListingDetailFromUrl() starting to extract details from ${listing.url}`,
    );

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto(listing.url);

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
    const postedAt = await this.scraperService.extractPostedAt(
      page,
      postedAtSelector,
    );
    await page.close();
    await browser.close();

    const listingDescription: Partial<Prisma.ListingCreateInput> = {
      ...listing,
      description,
      price,
      location,
      posted_at: postedAt,
    };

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
      website: 'hardverapro',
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
