import { Test, TestingModule } from '@nestjs/testing';
import { ScraperService } from '../../general/scraper.service';

describe('ScraperService', () => {
  let scraperService: ScraperService;
  let service: ScraperService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScraperService],
    }).compile();

    service = module.get<ScraperService>(ScraperService);
    scraperService = service;
  });

  it('should be defined', () => {
    expect(scraperService).toBeDefined();
  });

  describe('extractOffsetNumber()', () => {
    it('should extract the highest number from offset range', async () => {
      const result = service.extractOffsetNumber('1 - 100');

      expect(result).toBe('100');
    });
  });
});
