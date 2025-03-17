export interface Product {
  id: string;
  created_at: string;
  title: string;
  description: string;
  status: 'active' | 'inactive';
  posted_at: string;
  category: 'MacBook Pro' | 'MacBook Air'; // TODO: rename product type?
  price: number;
  location: string;
  image_url: string;
  website_url: string;
  specs: {
    processor: string;
    ram: string;
    storage: string;
    screen_size: string;
    color: string;
    release_year: number;
    condition: string;
    product_score: number;
    valuce_score: number;
  };
}

export const dummyProducts: Product[] = [
  // MacBook Pro models
  {
    id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
    title: 'Used MacBook Pro 14" M3 Pro (2023)',
    description:
      'Excellent condition used MacBook Pro 14-inch with M3 Pro chip. This premium laptop features the powerful Apple Silicon M3 Pro processor, offering outstanding performance for creative professionals and developers. Minor cosmetic wear but perfect working condition with all features fully functional. The Liquid Retina XDR display provides incredible color accuracy and contrast for photo and video editing. Battery health at 96%, ensuring long-lasting performance away from power sources. Includes original Apple charger and box with all documentation. This is one of the most powerful MacBooks available on the market today, perfect for demanding tasks.',
    status: 'active',
    created_at: '2023-11-10T10:30:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Pro',
    price: 1699,
    location: 'Budapest',
    specs: {
      processor: 'M3 Pro 12-core',
      ram: '18GB',
      storage: '512GB SSD',
      screen_size: '14-inch',
      color: 'Space Black',
      release_year: 2023,
      condition: 'Excellent',
      product_score: 9.2,
      valuce_score: 7.5,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697311054290',
    website_url: 'https://www.ebay.com/itm/macbook-pro-m3-pro',
  },
  {
    id: '7826e08c-dcef-4581-bdba-a294bca943a9',
    title: 'Used MacBook Pro 16" M3 Max (2023)',
    description:
      'Lightly used MacBook Pro 16-inch with M3 Max chip. Only 3 months old with AppleCare+ until 2026. Perfect condition with no scratches or dents. Comes with original packaging and accessories.',
    status: 'active',
    created_at: '2023-11-15T14:45:00Z',
    posted_at: '2025-02-06T20:25:00Z',
    category: 'MacBook Pro',
    price: 2999,
    location: 'Győr',
    specs: {
      processor: 'M3 Max 16-core',
      ram: '36GB',
      storage: '1TB SSD',
      screen_size: '16-inch',
      color: 'Space Black',
      release_year: 2023,
      condition: 'Like New',
      product_score: 9.5,
      valuce_score: 6.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697311053688',
    website_url: 'https://www.swappa.com/listing/macbook-pro-m3-max',
  },
  {
    id: '4a25bb85-3b39-4de3-adad-93151e17af4c',
    title: 'Used MacBook Pro 14" M3 (2023)',
    description:
      'Used MacBook Pro with base M3 chip in good condition. Some minor scratches on the bottom case. Battery cycle count of 56. Includes charger but no original box.',
    status: 'active',
    created_at: '2023-11-05T09:15:00Z',
    posted_at: '2025-02-09T22:11:00Z',
    category: 'MacBook Pro',
    price: 1299,
    location: 'XIV. kerület / X. kerület',
    specs: {
      processor: 'M3 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screen_size: '14-inch',
      color: 'Silver',
      release_year: 2023,
      condition: 'Good',
      product_score: 8.5,
      valuce_score: 8.0,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697311054290',
    website_url: 'https://www.facebook.com/marketplace/item/macbook-pro-m3',
  },
  {
    id: 'd9d7bb91-8493-4dd7-a5c9-e94c8e0613a0',
    title: 'Used MacBook Pro 16" M2 Pro (2023)',
    description:
      'Pre-owned MacBook Pro 16-inch with M2 Pro chip. Professionally refurbished with new battery. Includes 90-day warranty. Minor cosmetic wear but excellent performance.',
    status: 'active',
    created_at: '2023-01-10T11:00:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Pro',
    price: 1999,
    location: 'Budapest',
    specs: {
      processor: 'M2 Pro 12-core',
      ram: '16GB',
      storage: '512GB SSD',
      screen_size: '16-inch',
      color: 'Space Gray',
      release_year: 2023,
      condition: 'Refurbished',
      product_score: 9.0,
      valuce_score: 7.2,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202301?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1671304673202',
    website_url: 'https://www.backmarket.com/macbook-pro-m2-pro',
  },
  {
    id: 'e1c7d45d-bc0a-4301-a763-7bf9d1d26cea',
    title: 'Used MacBook Pro 14" M2 Max (2023)',
    description:
      'Used MacBook Pro with M2 Max chip. Some light scratches on the lid but otherwise in great condition. Battery health at 92%. Includes charger and original box.',
    status: 'active',
    created_at: '2023-01-28T16:20:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Pro',
    price: 2499,
    location: 'Győr',
    specs: {
      processor: 'M2 Max 12-core',
      ram: '32GB',
      storage: '1TB SSD',
      screen_size: '14-inch',
      color: 'Space Gray',
      release_year: 2023,
      condition: 'Very Good',
      product_score: 9.3,
      valuce_score: 6.9,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202301?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1671304673229',
    website_url: 'https://www.amazon.com/used/macbook-pro-m2-max',
  },
  {
    id: '63a9f0ea-7bb3-46d0-b838-f5d3f42c2718',
    title: 'Used MacBook Pro 13" M2 (2022)',
    description:
      'Used MacBook Pro 13-inch with Touch Bar and M2 chip. Shows signs of wear with some scratches and dents. Battery health at 85%. Includes aftermarket charger.',
    status: 'inactive',
    created_at: '2022-06-15T13:40:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Pro',
    price: 899,
    location: 'Budapest',
    specs: {
      processor: 'M2 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screen_size: '13-inch',
      color: 'Silver',
      release_year: 2022,
      condition: 'Fair',
      product_score: 8.0,
      valuce_score: 7.5,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-silver-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1664497095569',
    website_url: 'https://www.ebay.com/itm/macbook-pro-m2-touchbar',
  },
  {
    id: 'afbce03a-103d-4e73-8a83-d8370d32c8a7',
    title: 'Used MacBook Pro 16" M1 Pro (2021)',
    description:
      "Used first-generation 16-inch MacBook Pro with M1 Pro chip. This revolutionary model marked Apple's transition to their own silicon in the Pro lineup, delivering exceptional performance and battery life. In excellent condition with minimal wear and only light usage from previous owner. The spacious 16-inch Liquid Retina XDR display provides incredible visual fidelity with deep blacks and vibrant colors, making it perfect for creative work. Battery health at 94%, nearly as good as new. Comes complete with original Apple MagSafe charger and retail box with all original documentation and accessories. The M1 Pro offers outstanding performance for video editing, software development, and other professional tasks while maintaining impressive energy efficiency.",
    status: 'active',
    created_at: '2021-10-25T10:10:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Pro',
    price: 1699,
    location: 'Győr',
    specs: {
      processor: 'M1 Pro 10-core',
      ram: '16GB',
      storage: '512GB SSD',
      screen_size: '16-inch',
      color: 'Silver',
      release_year: 2021,
      condition: 'Excellent',
      product_score: 9.5,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202110?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1632788574000',
    website_url: 'https://www.swappa.com/listing/macbook-pro-m1-pro-16',
  },
  {
    id: '1e668ad5-54c6-479b-8c5c-11b4b9efd283',
    title: 'Used MacBook Pro 14" M1 Pro (2021)',
    description:
      'Pre-owned MacBook Pro 14-inch with M1 Pro chip. Professionally refurbished with 1-year warranty. Includes new battery and fresh installation of macOS.',
    status: 'active',
    created_at: '2021-10-20T09:30:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Pro',
    price: 1499,
    location: 'Budapest',
    specs: {
      processor: 'M1 Pro 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screen_size: '14-inch',
      color: 'Space Gray',
      release_year: 2021,
      condition: 'Refurbished',
      product_score: 9.0,
      valuce_score: 7.2,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202110?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1632788573000',
    website_url: 'https://www.backmarket.com/macbook-pro-m1-pro-14',
  },
  {
    id: '7c982351-4cde-4e3b-afd0-77c3d2ec8ed3',
    title: 'Used MacBook Pro 13" M1 (2020)',
    description:
      'Used MacBook Pro with first-generation M1 chip. Shows moderate wear with some scratches. Battery health at 82%. Includes charger but no box.',
    status: 'inactive',
    created_at: '2020-11-10T11:45:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Pro',
    price: 799,
    location: 'Budapest',
    specs: {
      processor: 'M1 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screen_size: '13-inch',
      color: 'Space Gray',
      release_year: 2020,
      condition: 'Good',
      product_score: 8.2,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-spacegray-select-202011?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603406905000',
    website_url: 'https://www.facebook.com/marketplace/item/macbook-pro-m1-13',
  },
  {
    id: 'c6578a39-c5fb-4af6-b92d-781e8e6bccc0',
    title: 'Used MacBook Pro 16" Intel i9 (2019)',
    description:
      'Pre-owned Intel-based 16-inch MacBook Pro. Last generation before Apple Silicon. Some wear but fully functional. Battery replaced in 2022. Includes charger.',
    status: 'inactive',
    created_at: '2019-11-15T14:20:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Pro',
    price: 1199,
    location: 'Budapest',
    specs: {
      processor: 'Intel Core i9',
      ram: '16GB',
      storage: '1TB SSD',
      screen_size: '16-inch',
      color: 'Space Gray',
      release_year: 2019,
      condition: 'Good',
      product_score: 8.5,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16touch-space-select-201911?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1572825197207',
    website_url: 'https://www.ebay.com/itm/macbook-pro-16-intel-i9',
  },

  // MacBook Air models
  {
    id: 'd9c7550e-b7cd-4cee-b568-8272bdda251b',
    title: 'Used MacBook Air 15" M2 (2023)',
    description:
      'Lightly used MacBook Air 15-inch with M2 chip. This expanded-size Air model combines the sleek, fanless design with a significantly larger display area, perfect for productivity and entertainment. Only 4 months old with minimal usage from a careful owner who primarily used it as a secondary device. The laptop is in pristine condition with no scratches, dents, or signs of wear. The Midnight color finish is still flawless with minimal fingerprint marks. Battery health is at 100% with only 15 charging cycles. Includes original packaging with Apple stickers, USB-C charging brick, and braided USB-C to MagSafe 3 cable. This larger Air model offers the perfect balance of portability, screen real estate, and all-day battery life, making it ideal for students, writers, and professionals who value both mobility and screen space.',
    status: 'active',
    created_at: '2023-06-05T10:00:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 1099,
    location: 'Budapest',
    specs: {
      processor: 'M2 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screen_size: '15-inch',
      color: 'Midnight',
      release_year: 2023,
      condition: 'Like New',
      product_score: 9.0,
      valuce_score: 7.2,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-midnight-select-202306?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1684518479433',
    website_url: 'https://www.swappa.com/listing/macbook-air-m2-15',
  },
  {
    id: '3c5a9462-9c68-4d3b-85cd-6c43a0e95345',
    title: 'Used MacBook Air 13" M2 (2022)',
    description:
      'Used MacBook Air with redesigned M2 chassis. Some light scratches on the bottom. Battery health at 91%. Includes original charger but no box.',
    status: 'active',
    created_at: '2022-07-08T11:30:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 899,
    location: 'Budapest',
    specs: {
      processor: 'M2 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screen_size: '13-inch',
      color: 'Starlight',
      release_year: 2022,
      condition: 'Very Good',
      product_score: 8.8,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-starlight-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1653084303732',
    website_url: 'https://www.facebook.com/marketplace/item/macbook-air-m2-13',
  },
  {
    id: 'fcbdd83c-7008-4b86-8e5a-223b6cfc3039',
    title: 'Used MacBook Air 13" M2 (2022)',
    description:
      'Pre-owned MacBook Air with M2 chip. Professionally refurbished with 90-day warranty. Upgraded configuration with 16GB RAM and 512GB storage.',
    status: 'active',
    created_at: '2022-07-10T09:45:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 1199,
    location: 'Budapest',
    specs: {
      processor: 'M2 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screen_size: '13-inch',
      color: 'Space Gray',
      release_year: 2022,
      condition: 'Refurbished',
      product_score: 9.2,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-spacegray-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1653084303733',
    website_url: 'https://www.backmarket.com/macbook-air-m2-16gb',
  },
  {
    id: '87e6265a-8745-410d-9962-ed64fc71890a',
    title: 'Used MacBook Air 13" M1 (2020)',
    description:
      'Used MacBook Air with first-generation M1 chip. This groundbreaking model revolutionized the laptop market with its exceptional performance-to-power ratio and silent, fanless operation. The laptop is in great condition with minimal wear from light home office use. The aluminum chassis shows no dents and only the slightest surface marks on the bottom panel. Battery health is at an excellent 89%, providing 8-10 hours of real-world usage on a single charge. The beautiful gold finish still looks premium and eye-catching. This package includes the original 30W USB-C charger, original box with Apple stickers, and quick start guide. The M1 MacBook Air remains one of the best value laptops available, offering performance that rivals many higher-priced machines while maintaining incredible efficiency and portability. Perfect for students, writers, and professionals who need reliable all-day computing.',
    status: 'active',
    created_at: '2020-11-10T12:00:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 699,
    location: 'Budapest',
    specs: {
      processor: 'M1 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screen_size: '13-inch',
      color: 'Gold',
      release_year: 2020,
      condition: 'Very Good',
      product_score: 8.9,
      valuce_score: 7.2,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-gold-select-202011?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603399121000',
    website_url: 'https://www.ebay.com/itm/macbook-air-m1-gold',
  },
  {
    id: 'b9d58643-1b1d-4336-a332-a055c288e936',
    title: 'Used MacBook Air 13" M1 (2020)',
    description:
      'Used MacBook Air with upgraded 16GB RAM and 512GB storage. Some light scratches but excellent performance. Battery health at 90%. Includes charger.',
    status: 'active',
    created_at: '2020-11-12T14:30:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 899,
    location: 'Budapest',
    specs: {
      processor: 'M1 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screen_size: '13-inch',
      color: 'Silver',
      release_year: 2020,
      condition: 'Very Good',
      product_score: 9.0,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-silver-select-202011?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603399121000',
    website_url: 'https://www.swappa.com/listing/macbook-air-m1-16gb',
  },
  {
    id: '5f7a58ac-651d-4aea-ba7b-5ee6198dd817',
    title: 'Used MacBook Air 13" Intel i5 (2020)',
    description:
      'Used Intel-based MacBook Air from early 2020. Shows moderate wear with some scratches. Battery health at 80%. Includes aftermarket charger.',
    status: 'inactive',
    created_at: '2020-03-18T10:15:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 499,
    location: 'Budapest',
    specs: {
      processor: 'Intel Core i5 dual-core',
      ram: '8GB',
      storage: '256GB SSD',
      screen_size: '13-inch',
      color: 'Space Gray',
      release_year: 2020,
      condition: 'Fair',
      product_score: 7.5,
      valuce_score: 7.0,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-spacegray-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603332211000',
    website_url:
      'https://www.facebook.com/marketplace/item/macbook-air-intel-2020',
  },
  {
    id: 'a3b9d9c7-5b1a-4d2e-8c5f-4b42f8cf1c28',
    title: 'Used MacBook Air 13" Intel i7 (2020)',
    description:
      'Pre-owned high-end Intel MacBook Air with quad-core i7. Professionally refurbished with new battery. Includes 60-day warranty and original charger.',
    status: 'inactive',
    created_at: '2020-03-20T11:45:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 699,
    location: 'Budapest',
    specs: {
      processor: 'Intel Core i7 quad-core',
      ram: '16GB',
      storage: '512GB SSD',
      screen_size: '13-inch',
      color: 'Silver',
      release_year: 2020,
      condition: 'Refurbished',
      product_score: 8.5,
      valuce_score: 7.2,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-silver-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603332212000',
    website_url: 'https://www.backmarket.com/macbook-air-i7-2020',
  },
  {
    id: 'd01589d6-914a-4ef9-9c26-2c3d6a80e67e',
    title: 'Used MacBook Air 13" M2 (2022)',
    description:
      'Used MacBook Air with M2 chip in Midnight color. Some fingerprint smudges but otherwise excellent condition. Battery health at 95%. Includes original accessories.',
    status: 'active',
    created_at: '2022-07-15T13:20:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 999,
    location: 'Budapest',
    specs: {
      processor: 'M2 8-core',
      ram: '8GB',
      storage: '512GB SSD',
      screen_size: '13-inch',
      color: 'Midnight',
      release_year: 2022,
      condition: 'Excellent',
      product_score: 9.5,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-midnight-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1653084303732',
    website_url: 'https://www.amazon.com/used/macbook-air-m2-midnight',
  },
  {
    id: 'f498ce91-d780-4ea0-9ffc-88e522fdf8a1',
    title: 'Used MacBook Air 15" M2 (2023)',
    description:
      'Used MacBook Air 15-inch with upgraded specs, featuring the powerful M2 chip with enhanced performance for demanding applications. This premium configuration includes 16GB of unified memory, allowing for seamless multitasking and smooth operation of memory-intensive applications like Photoshop, Final Cut Pro, and development environments. The spacious 512GB SSD provides ample storage for your projects, applications, and media library while delivering lightning-fast data access. Only 5 months old and covered by AppleCare+ until 2026, providing comprehensive protection against accidents and hardware failures. The laptop has been meticulously maintained in excellent condition with minimal usage in a smoke-free, pet-free home office environment. The beautiful Starlight finish still looks immaculate with no scratches or dents. This complete package includes the original box with all documentation, Apple stickers, original 35W Dual USB-C charger, and braided USB-C to MagSafe 3 cable. The 15-inch display provides significantly more screen real estate than the traditional 13-inch model, making it ideal for productivity while maintaining the iconic thin and light design of the Air series.',
    status: 'active',
    created_at: '2023-06-10T09:30:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 1399,
    location: 'Budapest',
    specs: {
      processor: 'M2 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screen_size: '15-inch',
      color: 'Starlight',
      release_year: 2023,
      condition: 'Like New',
      product_score: 9.2,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-starlight-select-202306?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1684518479434',
    website_url: 'https://www.swappa.com/listing/macbook-air-m2-15-16gb',
  },
  {
    id: 'b5a5e9d7-3e4f-4fb9-a199-a42f8dd5e9a2',
    title: 'Used MacBook Air 13" M1 (2020)',
    description:
      'Used MacBook Air with M1 chip and upgraded 512GB storage. Good condition with some minor scratches on the bottom. Battery health at 87%. Includes charger.',
    status: 'active',
    created_at: '2020-11-15T15:45:00Z',
    posted_at: '2025-02-06T11:03:00Z',
    category: 'MacBook Air',
    price: 799,
    location: 'Budapest',
    specs: {
      processor: 'M1 8-core',
      ram: '8GB',
      storage: '512GB SSD',
      screen_size: '13-inch',
      color: 'Space Gray',
      release_year: 2020,
      condition: 'Good',
      product_score: 8.7,
      valuce_score: 7.8,
    },
    image_url:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-spacegray-select-202011?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603399121000',
    website_url: 'https://www.ebay.com/itm/macbook-air-m1-512gb',
  },
];
