import { Controller } from '@nestjs/common';
import PromisePool from '@supercharge/promise-pool';
import * as cheerio from 'cheerio';
import fetch from 'node-fetch';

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

  private async scrape(html: string) {
    const currentPage = cheerio.load(html);

    console.log('currentPage', currentPage);

    const listings = currentPage('li.media');
    const listingsArray = Array.from(listings);

    const resultArray: ScraperResult[] = [];

    for (const listing of listingsArray) {
      const currentListing = currentPage(listing);
      const title = this.extractTitle(currentListing);
      const isExcluded = this.checkIfExcluded(title);

      if (isExcluded) {
        console.log(`Title contains excluded word, skipping listing ${title}`);
        continue;
      }

      const priceText = currentPage(listing)
        .find('.uad-col.uad-col-title .uad-price span.text-nowrap')
        .first()
        .text()
        .trim();

      const price = parseInt(
        priceText.replace(/\s/g, '').replace('Ft', ''),
        10,
      );

      const location = currentPage(listing)
        .find('.uad-cities')
        .text()
        .replace(/,/g, ' / ')
        .trim();

      const url = currentPage(listing).find('a.uad-image').attr('href').trim();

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

  public async extractData({ url }: { url: string }) {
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

        const response = await fetch(urlWithOffset);
        const html = await response.text();
        const results = await this.scrape(html);

        return results;
      });

    return results;
  }
}
