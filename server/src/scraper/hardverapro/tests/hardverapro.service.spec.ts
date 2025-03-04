import { Test, TestingModule } from '@nestjs/testing';
import { HardveraproScraperService } from '../hardverapro.service';
import { ScraperService } from '../../general/scraper.service';
import { Page } from 'playwright';

describe('HardveraproScraperService', () => {
  let hardveraproScraperService: HardveraproScraperService;
  let scraperService: ScraperService;

  // Create mock for Page
  const mockPage = {
    goto: jest.fn(),
    $: jest.fn(),
  } as unknown as Page;

  // Mock text element
  const mockTextElement = {
    textContent: jest.fn(),
  };

  beforeEach(async () => {
    const mockScraperService = {
      acceptPrivacyPolicyPopup: jest.fn(),
      waitForSelector: jest.fn(),
      waitForTimeout: jest.fn(),
      extractPageListings: jest.fn(),
      extractDescription: jest.fn(),
      extractPrice: jest.fn(),
      extractLocation: jest.fn(),
      extractPostedAt: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HardveraproScraperService,
        {
          provide: ScraperService,
          useValue: mockScraperService,
        },
      ],
    }).compile();

    hardveraproScraperService = module.get<HardveraproScraperService>(
      HardveraproScraperService,
    );
    scraperService = module.get<ScraperService>(ScraperService);
  });

  it('should be defined', () => {
    expect(hardveraproScraperService).toBeDefined();
  });

  describe('getNextOffsetNumber', () => {
    it('should return the highest offset number', async () => {});

    it('should handle single number in offset', async () => {
      const result = await hardveraproScraperService.getNextOffsetNumber(
        'test-url',
        mockPage,
        'selector',
      );

      expect(result).toBe('100');
    });
  });
});
