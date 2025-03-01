import { Controller } from '@nestjs/common';
import { PrismaClient, Prisma, Listing } from '@prisma/client';
import PromisePool from '@supercharge/promise-pool';
import { chromium, Page } from 'playwright';

const controllerName = 'scraper';

export type ScraperResult = {
  title: string;
  price: number;
  location: string;
  url: string;
};

@Controller(controllerName)
export class ScraperController {
  private checkIfExcluded = (title: string): boolean => {
    const excludedWords = [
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

    return excludedWords.some((word) => {
      if (word instanceof RegExp) {
        return word.test(title);
      } else {
        return title.toLowerCase().includes(word);
      }
    });
  };

  private async acceptPrivacyPolicy(page: Page) {
    try {
      await page.waitForSelector("button:has-text('Elfogadom')", {
        timeout: 1500,
      });
      const button = page.locator("button:has-text('Elfogadom')");
      await button.click();
    } catch (error) {
      // Button not found, continue with the process
      console.log('Privacy policy button not found, continuing...');
    }
  }

  private async waitForTimeout(page: Page, timeout: number = 1000) {
    const randomTimeout = Math.floor(Math.random() * timeout) + 1000;
    await page.waitForTimeout(randomTimeout);
  }

  public async extractPageListings({
    url,
    page,
  }: {
    url: string;
    page: Page;
  }): Promise<Prisma.ListingCreateInput[]> {
    // Navigate to the page and wait for content to load
    await page.goto(url, { waitUntil: 'domcontentloaded' });

    try {
      await page.waitForSelector('li.media', { timeout: 1000 });
    } catch (error) {
      console.log(
        'extractPageListings() error waiting for selector li.media',
        error,
      );
    }

    console.log(
      'extractPageListings() starting to extract listings from:',
      url,
    );

    // Get all listings
    const listingsArray = await page.$$('li.media');
    const resultArray: Prisma.ListingCreateInput[] = [];

    for (const listing of listingsArray) {
      // Extract title
      const titleElement = await listing.$('.uad-col.uad-col-title h1 a');
      const titleText = (await titleElement?.textContent()) ?? '';
      const title = titleText.replace(/,/g, ' ').trim();

      // Check if title contains excluded words
      const isExcluded = this.checkIfExcluded(title);
      if (isExcluded) {
        console.log(
          `extractPageListings() Title contains excluded word, skipping listing`,
          title,
        );
        continue;
      }

      // Extract location
      const locationElement = await listing.$('.uad-cities');
      const locationText = (await locationElement?.textContent()) || '';
      const location = locationText.replace(/,/g, ' / ').trim();

      // Extract URL
      const urlElement = await listing.$('a.uad-image');
      const href = (await urlElement?.getAttribute('href')) || '';
      const url = href.trim();

      resultArray.push({
        title,
        url,
        website: 'hardverapro',
        product_type: 'macbook',
      });
    }

    return resultArray;
  }

  public async getNextOffsetNumber(url: string, page: Page): Promise<string> {
    await page.goto(url);

    await this.acceptPrivacyPolicy(page);

    await page.waitForSelector('li.dropdown.nav-pager > a');
    const text = await page.$('li.dropdown.nav-pager > a');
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
      );

      const isOffsetNumberAlreadyInArray =
        offsetStringArray.includes(nextOffsetNumber);

      if (isOffsetNumberAlreadyInArray) {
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
   * @param url - The URL of the hardverapro page
   * @returns An array of Listing objects
   */
  public async extractHardveraproListingUrls({
    url,
  }: {
    url: string;
  }): Promise<Prisma.ListingCreateInput[]> {
    const offsetNumbers = await this.getOffsetNumbers({ url });

    const { results } = await PromisePool.for(offsetNumbers)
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

        await this.waitForTimeout(page, 1000);

        const results = await this.extractPageListings({
          url: urlWithOffset,
          page,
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

  public async extractListingDetailFromUrls(
    hardveraproListings: Prisma.ListingCreateInput[],
  ): Promise<Partial<Prisma.ListingDescriptionCreateInput>[]> {
    console.log(
      `extractListingDetailFromUrls() starting to extract details from ${hardveraproListings.length} listing pages`,
    );

    const { results } = await PromisePool.for(hardveraproListings)
      .withConcurrency(1)
      .handleError((error) => {
        console.error('Error processing offset number', error);
      })
      .process(async (listing) => {
        const browser = await chromium.launch({ headless: true });
        const page = await browser.newPage();
        await page.goto(listing.url);

        await this.waitForTimeout(page, 1000);

        // Try to press privacy policy dialog confirm if it exists
        await this.acceptPrivacyPolicy(page);

        await page.waitForSelector('div.uad > div.uad-content > div > p');
        const descriptionElement = await page.$(
          'div.uad > div.uad-content > div > p',
        );
        const description = await descriptionElement?.textContent();

        // Extract price
        const priceElement = await page.$(
          '.uad-col.uad-col-title .uad-price span.text-nowrap',
        );
        const priceText = (await priceElement?.textContent()) || '0';
        const price = parseInt(
          priceText.replace(/\s/g, '').replace('Ft', ''),
          10,
        );

        await page.close();
        await browser.close();

        const listingDescription: Partial<Prisma.ListingDescriptionCreateInput> =
          {
            description,
            price,
          };
        return listingDescription;
      });

    console.log(
      `extractListingDetailFromUrls() extracted details from ${results.length} listing pages`,
    );

    return results;
  }
}
