import { Controller } from '@nestjs/common';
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
  private $: cheerio.Root;

  constructor() {}

  private extractTitle(listing: cheerio.Element) {
    return this.$(listing).find('.uad-col.uad-col-title h1 a').text().trim();
  }

  async scrape(url: string) {
    const response = await fetch(url);
    const html = await response.text();
    this.$ = cheerio.load(html);

    const listings = this.$('li.media');
    const listingsArray = Array.from(listings);

    type Listing = (typeof listings)[number];

    const excludedWords = [
      new RegExp('(hib[áa]s)', 'i'), // hibás, hibas
      new RegExp('(alkatr[ée]sz)', 'i'), // alkatrész, alkatresz
      new RegExp('(f[ée]lkonfig)', 'i'), // félkonfig, felkonfig
      new RegExp('(felv[áa]s[áa]rl[áa]s)', 'i'), // felvásárlás
      new RegExp('(felv[áa]s[áa]rl[áa]sa)', 'i'), // felvásárlása
      new RegExp('(cser[ée]ln[ée]m)', 'i'), // cserélném
      'csere',
      'keresek',
      'elkelt',
      'jegelve',
      'eladva',
      'lapok',
      'szerver',
      'darab',
      'doboz',
    ];

    const resultArray: ScraperResult[] = [];

    for (const listing of listingsArray) {
      // Correct selector for the title
      const title = this.extractTitle(listing);

      // Check if the listing contains excluded words
      const isExcluded = excludedWords.some((word) => {
        if (word instanceof RegExp) {
          return word.test(title);
        } else {
          return title.toLowerCase().includes(word);
        }
      });

      if (isExcluded) {
        console.log(`Skipping listing (contains excluded word): ${title}`);
        continue;
      }

      // Correct selector for the price (use the first occurrence only)
      const priceText = this.$(listing)
        .find('.uad-col.uad-col-title .uad-price span.text-nowrap')
        .first()
        .text()
        .trim();
      const price = parseInt(
        priceText.replace(/\s/g, '').replace('Ft', ''),
        10,
      );

      // Extract location
      const location = this.$(listing).find('.uad-cities').text().trim();

      // Extract URL
      const listingUrl = this.$(listing)
        .find('a.uad-image')
        .attr('href')
        .trim();
      const fullUrl = listingUrl;

      resultArray.push({
        title,
        price,
        location,
        url: fullUrl,
      });
    }

    return resultArray;
  }
}
