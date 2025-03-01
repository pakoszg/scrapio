import { Controller, Injectable } from '@nestjs/common';
import { PrismaClient, Prisma, Listing } from '@prisma/client';
import PromisePool from '@supercharge/promise-pool';
import { chromium, ElementHandle, Page } from 'playwright';
import { ScraperService } from '../general/scraper.service';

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
const priceSelector = '.uad-col.uad-col-title .uad-price span.text-nowrap';
const locationSelector = '.uad-time-location > span:nth-child(1)';
const titleSelector = '.uad-col.uad-col-title h1 a';
const listingUrlSelector = 'a.uad-image';
const postedAtSelector =
  '.uad-time-location.align-items-center > span:nth-child(3)';
const offsetNumberSelector = 'li.dropdown.nav-pager > a';

@Injectable()
export class HardveraproScraperService {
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

    const text = await page.$(selector);
    const textContent = await text?.textContent();

    const textContentSplitted = textContent?.split('-');

    // [ '\n\t\t\t\t\t1 ', ' 100 \n\t\t\t\t' ]
    return textContentSplitted[1].trim();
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

      const isOffsetNumberDivisibleBy100 =
        parseInt(nextOffsetNumber) % 100 === 0;

      if (isOffsetNumberAlreadyInArray || isOffsetNumberDivisibleBy100) {
        break;
      }

      console.log(
        'getOffsetNumbers() found next offset number:',
        nextOffsetNumber,
      );

      urlObject.searchParams.set('offset', nextOffsetNumber);
      offsetStringArray.push(nextOffsetNumber);
    }

    console.log(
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

        console.log(
          `extractPageListings() extracted ${results.length} listings with offset ${offsetNumber}`,
        );

        await page.close();
        await browser.close();

        return results;
      });

    const flatResults = results.flat();

    console.log(
      `extractHardveraproListingUrls() extracted total ${flatResults.length} listings`,
    );

    return flatResults;
  }

  public async extractListingDetailFromUrl(
    listing: Prisma.ListingCreateInput,
  ): Promise<Partial<Prisma.ListingDescriptionCreateInput>> {
    console.log(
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

    const listingDescription: Partial<Prisma.ListingDescriptionCreateInput> = {
      ...listing,
      description,
      price,
      location,
      posted_at: postedAt,
    };
    return listingDescription;
  }
}
