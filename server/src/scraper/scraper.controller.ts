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
    return this.$(listing)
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

  async scrape(url: string) {
    const response = await fetch(url);
    const html = await response.text();
    this.$ = cheerio.load(html);

    const listings = this.$('li.media');
    const listingsArray = Array.from(listings);

    const resultArray: ScraperResult[] = [];

    for (const listing of listingsArray) {
      const title = this.extractTitle(listing);
      const isExcluded = this.checkIfExcluded(title);

      if (isExcluded) {
        console.log(`Title contains excluded word, skipping listing ${title}`);
        continue;
      }

      const priceText = this.$(listing)
        .find('.uad-col.uad-col-title .uad-price span.text-nowrap')
        .first()
        .text()
        .trim();

      const price = parseInt(
        priceText.replace(/\s/g, '').replace('Ft', ''),
        10,
      );

      const location = this.$(listing).find('.uad-cities').text().trim();
      const url = this.$(listing).find('a.uad-image').attr('href').trim();

      resultArray.push({
        title,
        price,
        location,
        url,
      });
    }

    return resultArray;
  }
}
