import { Controller } from '@nestjs/common';
import PromisePool from '@supercharge/promise-pool';
import * as cheerio from 'cheerio';
import fetch from 'node-fetch';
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
  private extractTitle(currentListing: cheerio.Cheerio): string {
    return currentListing
      .find('.uad-col.uad-col-title h1 a')
      .text()
      .replace(/,/g, ' ')
      .trim();
  }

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

  private async getHardveraproPageData({
    url,
    page,
  }: {
    url: string;
    page: Page;
  }) {
    // Navigate to the page and wait for content to load
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('li.media');

    // Get all listings
    const listingsArray = await page.$$('li.media');
    const resultArray: ScraperResult[] = [];

    for (const listing of listingsArray) {
      // Extract title
      const titleElement = await listing.$('.uad-col.uad-col-title h1 a');
      const titleText = (await titleElement?.textContent()) ?? '';
      const title = titleText.replace(/,/g, ' ').trim();

      // Check if title contains excluded words
      const isExcluded = this.checkIfExcluded(title);
      if (isExcluded) {
        console.log(`Title contains excluded word, skipping listing ${title}`);
        continue;
      }

      // Extract price
      const priceElement = await listing.$(
        '.uad-col.uad-col-title .uad-price span.text-nowrap',
      );
      const priceText = (await priceElement?.textContent()) || '0';
      const price = parseInt(
        priceText.replace(/\s/g, '').replace('Ft', ''),
        10,
      );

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
        price,
        location,
        url,
      });
    }

    return resultArray;
  }

  public getNextOffsetNumber(html: string): string {
    const a = cheerio.load(html);
    const text = a('li.dropdown.nav-pager > a').text().trim();

    // TODO: this is not the best way to get the page number
    const pageNumber = text.split('-')[2].trim();

    return pageNumber;
  }

  public async getOffsetNumbers({ url }: { url: string }): Promise<string[]> {
    const urlObject = new URL(url);
    const initialOffset = '0';
    urlObject.searchParams.set('offset', initialOffset);
    let offsetStringArray: string[] = [initialOffset];

    while (true) {
      console.log('urlObject', urlObject);

      const urlWithOffset = urlObject.toString();
      const response = await fetch(urlWithOffset);
      const html = await response.text();
      const nextOffsetNumber = this.getNextOffsetNumber(html);
      const isOffsetNumberAlreadyInArray =
        offsetStringArray.includes(nextOffsetNumber);

      if (isOffsetNumberAlreadyInArray) {
        break;
      }

      urlObject.searchParams.set('offset', nextOffsetNumber);
      offsetStringArray.push(nextOffsetNumber);
    }

    return offsetStringArray;
  }

  public async extractHardveraproTitleAndUrls({ url }: { url: string }) {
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

        const results = await this.getHardveraproPageData({
          url: urlWithOffset,
          page,
        });

        await page.close();
        await browser.close();

        return results;
      });

    return results.flat();
  }

  public async extractPageDetailsFromUrls(
    hardveraproListings: ScraperResult[],
  ) {
    const { results } = await PromisePool.for(hardveraproListings)
      .withConcurrency(1)
      .handleError((error) => {
        console.error('Error processing offset number', error);
      })
      .process(async (hardveraproResults) => {
        const browser = await chromium.launch({ headless: true }); // Set headless to false for debugging
        const page = await browser.newPage();
        await page.goto(hardveraproResults.url);

        // Try to press privacy policy dialog confirm if it exists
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

        await page.waitForSelector('div.uad > div.uad-content > div > p');
        const details = await page.$('div.uad > div.uad-content > div > p');
        const detailsText = await details?.textContent();

        await page.close();
        await browser.close();

        return detailsText;
      });

    return results;
  }
}
