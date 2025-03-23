import { Injectable } from '@nestjs/common';
import { Prisma } from '../../../generated/prisma_client';
import { ElementHandle, Page } from 'playwright';
import { DatabaseLogger } from '../logger/logger.service';
import { expect } from '@playwright/test';

@Injectable()
export class ScraperService {
  constructor(private readonly logger: DatabaseLogger) {
    this.logger.setContext(ScraperService.name);
  }

  public checkIfExcluded = (
    title: string,
    excludedWords: (string | RegExp)[],
  ): boolean => {
    return excludedWords.some((word) => {
      if (word instanceof RegExp) {
        return word.test(title);
      } else {
        return title.toLowerCase().includes(word);
      }
    });
  };

  public async acceptPrivacyPolicyPopup(page: Page, selector: string) {
    try {
      await page.waitForSelector(selector, {
        timeout: 1500,
      });
      const button = page.locator(selector);
      await button.click();
    } catch (error) {
      // Button not found, continue with the process
      this.logger.log('Privacy policy button not found, continuing...');
      return;
    }
  }

  public async waitForTimeout(page: Page, timeout: number = 1000) {
    const randomTimeout = Math.floor(Math.random() * timeout) + 1000;
    await page.waitForTimeout(randomTimeout);
  }

  public async waitForSelector(
    listing: ElementHandle<SVGElement | HTMLElement> | Page,
    selector: string,
  ) {
    try {
      await listing.waitForSelector(selector);
    } catch (error) {
      this.logger.log(
        `waitForSelector() error waiting for selector ${selector}: ${JSON.stringify(error)}`,
      );
    }
  }

  public async extractListingTitle(
    listing: ElementHandle<SVGElement | HTMLElement>,
    selector: string,
  ) {
    this.waitForSelector(listing, selector);

    const titleElement = await listing.$(selector);
    const titleText = (await titleElement?.textContent()) ?? '';
    const title = titleText.replace(/,/g, ' ').trim();
    return title;
  }

  public async extractListingUrl(
    listing: ElementHandle<SVGElement | HTMLElement>,
    selector: string,
  ) {
    this.waitForSelector(listing, selector);

    const urlElement = await listing.$(selector);
    const href = (await urlElement?.getAttribute('href')) || '';
    const url = href.trim();
    return url;
  }

  public async extractDescription(
    page: Page,
    selector: string,
  ): Promise<string> {
    try {
      await page.waitForSelector(selector);
    } catch {
      return '';
    }

    const descriptionElement = await page.$(selector);
    const description = (await descriptionElement?.textContent()) || '';
    return description.trim();
  }

  public async extractPrice(page: Page, selector: string): Promise<number> {
    try {
      await page.waitForSelector(selector);
    } catch {
      return 0;
    }

    const priceElement = await page.$(selector);
    const priceText = (await priceElement?.textContent()) || '0';
    const price = parseInt(priceText.replace(/\s/g, '').replace('Ft', ''), 10);
    return price;
  }

  public extractOffsetNumber(textContent: string): string {
    const textContentSplitted = textContent?.split('-') ?? [];

    const highestOffsetNumber = textContentSplitted?.reduce(
      (cur: string, acc: string) => {
        if (Number(acc.trim()) < Number(cur.trim())) {
          return cur.trim();
        }

        return acc ? acc.trim() : cur.trim();
      },
    );

    return highestOffsetNumber;
  }

  public async extractOffsetNumberString(
    page: Page,
    selector: string,
  ): Promise<string> {
    const text = await page.$(selector);
    const textContent = (await text?.textContent())?.trim();
    const higherOffsetNumber = this.extractOffsetNumber(textContent);

    return higherOffsetNumber;
  }

  public async extractLocation(page: Page, selector: string): Promise<string> {
    try {
      await page.waitForSelector(selector);
    } catch {
      return 'Location not found';
    }

    const locationElement = await page.$(selector);
    const locationText = (await locationElement?.textContent()) || '';
    const location = locationText.replace(/,/g, ' / ').trim();
    return location;
  }

  public async extractImageUrl(page: Page, selector: string): Promise<string> {
    const imageElement = page.locator(selector).locator('nth=0');
    await expect(imageElement).toHaveAttribute('src');

    const imageUrl = (await imageElement.getAttribute('src')) || '';
    return `https:${imageUrl}`;
  }

  public async extractPostedAt(page: Page, selector: string): Promise<Date> {
    const postedAtElement = page.locator(selector);
    const postedAtText = await postedAtElement.textContent();
    const postedAt = new Date(postedAtText);

    if (isNaN(postedAt.getTime())) {
      this.logger.log('extractPostedAt() postedAt is NaN, returning null');
      return null;
    }

    return postedAt;
  }

  public async extractPageListings({
    url,
    page,
    listingSelector,
    titleSelector,
    titleExcludedWords,
    listingUrlSelector,
    productType,
  }: {
    url: string;
    page: Page;
    listingSelector: string;
    titleSelector: string;
    titleExcludedWords: (string | RegExp)[];
    listingUrlSelector: string;
    productType: string;
  }): Promise<Prisma.ScrapedProductCreateInput[]> {
    // Navigate to the page and wait for content to load
    await page.goto(url, { waitUntil: 'domcontentloaded' });

    try {
      await page.waitForSelector(listingSelector, { timeout: 1000 });
    } catch (error) {
      this.logger.log(
        `extractPageListings() error waiting for selector ${listingSelector}: ${JSON.stringify(error)}`,
      );
    }

    this.logger.log(
      `extractPageListings() starting to extract listings from: ${url}`,
    );

    const listingsArray = await page.$$(listingSelector);
    const resultArray: Prisma.ScrapedProductCreateInput[] = [];

    for (const listing of listingsArray) {
      const title = await this.extractListingTitle(listing, titleSelector);
      const isExcluded = this.checkIfExcluded(title, titleExcludedWords);

      if (isExcluded) {
        this.logger.log(
          `extractPageListings() Title contains excluded word, skipping listing: ${title}`,
        );
        continue;
      }

      const websiteUrl = await this.extractListingUrl(
        listing,
        listingUrlSelector,
      );

      resultArray.push({
        title,
        website_url: websiteUrl,
        product_type: productType,
      });
    }

    return resultArray;
  }
}
