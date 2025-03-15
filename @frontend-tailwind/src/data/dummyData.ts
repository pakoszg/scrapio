export interface Product {
  id: number;
  title: string;
  description: string;
  status: 'active' | 'inactive';
  createdAt: string;
  category: 'MacBook Pro' | 'MacBook Air';
  price: number;
  score: number;
  specs: {
    processor: string;
    ram: string;
    storage: string;
    screenSize: string;
    color: string;
    releaseYear: number;
  };
  imageUrl: string;
  websiteUrl: string;
  condition: string;
}

export const dummyProducts: Product[] = [
  // MacBook Pro models
  {
    id: 1,
    title: 'Used MacBook Pro 14" M3 Pro (2023)',
    description:
      'Excellent condition used MacBook Pro 14-inch with M3 Pro chip. Minor cosmetic wear but perfect working condition. Battery health at 96%. Includes original charger and box.',
    status: 'active',
    createdAt: '2023-11-10T10:30:00Z',
    category: 'MacBook Pro',
    price: 1699,
    score: 9.2,
    specs: {
      processor: 'M3 Pro 12-core',
      ram: '18GB',
      storage: '512GB SSD',
      screenSize: '14-inch',
      color: 'Space Black',
      releaseYear: 2023,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697311054290',
    websiteUrl: 'https://www.ebay.com/itm/macbook-pro-m3-pro',
    condition: 'Excellent',
  },
  {
    id: 2,
    title: 'Used MacBook Pro 16" M3 Max (2023)',
    description:
      'Lightly used MacBook Pro 16-inch with M3 Max chip. Only 3 months old with AppleCare+ until 2026. Perfect condition with no scratches or dents. Comes with original packaging and accessories.',
    status: 'active',
    createdAt: '2023-11-15T14:45:00Z',
    category: 'MacBook Pro',
    price: 2999,
    score: 9.5,
    specs: {
      processor: 'M3 Max 16-core',
      ram: '36GB',
      storage: '1TB SSD',
      screenSize: '16-inch',
      color: 'Space Black',
      releaseYear: 2023,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697311053688',
    websiteUrl: 'https://www.swappa.com/listing/macbook-pro-m3-max',
    condition: 'Like New',
  },
  {
    id: 3,
    title: 'Used MacBook Pro 14" M3 (2023)',
    description:
      'Used MacBook Pro with base M3 chip in good condition. Some minor scratches on the bottom case. Battery cycle count of 56. Includes charger but no original box.',
    status: 'active',
    createdAt: '2023-11-05T09:15:00Z',
    category: 'MacBook Pro',
    price: 1299,
    score: 8.5,
    specs: {
      processor: 'M3 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screenSize: '14-inch',
      color: 'Silver',
      releaseYear: 2023,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-silver-select-202310?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1697311054290',
    websiteUrl: 'https://www.facebook.com/marketplace/item/macbook-pro-m3',
    condition: 'Good',
  },
  {
    id: 4,
    title: 'Used MacBook Pro 16" M2 Pro (2023)',
    description:
      'Pre-owned MacBook Pro 16-inch with M2 Pro chip. Professionally refurbished with new battery. Includes 90-day warranty. Minor cosmetic wear but excellent performance.',
    status: 'active',
    createdAt: '2023-01-10T11:00:00Z',
    category: 'MacBook Pro',
    price: 1999,
    score: 9.0,
    specs: {
      processor: 'M2 Pro 12-core',
      ram: '16GB',
      storage: '512GB SSD',
      screenSize: '16-inch',
      color: 'Space Gray',
      releaseYear: 2023,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202301?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1671304673202',
    websiteUrl: 'https://www.backmarket.com/macbook-pro-m2-pro',
    condition: 'Refurbished',
  },
  {
    id: 5,
    title: 'Used MacBook Pro 14" M2 Max (2023)',
    description:
      'Used MacBook Pro with M2 Max chip. Some light scratches on the lid but otherwise in great condition. Battery health at 92%. Includes charger and original box.',
    status: 'active',
    createdAt: '2023-01-28T16:20:00Z',
    category: 'MacBook Pro',
    price: 2499,
    score: 9.3,
    specs: {
      processor: 'M2 Max 12-core',
      ram: '32GB',
      storage: '1TB SSD',
      screenSize: '14-inch',
      color: 'Space Gray',
      releaseYear: 2023,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202301?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1671304673229',
    websiteUrl: 'https://www.amazon.com/used/macbook-pro-m2-max',
    condition: 'Very Good',
  },
  {
    id: 6,
    title: 'Used MacBook Pro 13" M2 (2022)',
    description:
      'Used MacBook Pro 13-inch with Touch Bar and M2 chip. Shows signs of wear with some scratches and dents. Battery health at 85%. Includes aftermarket charger.',
    status: 'inactive',
    createdAt: '2022-06-15T13:40:00Z',
    category: 'MacBook Pro',
    price: 899,
    score: 8.0,
    specs: {
      processor: 'M2 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screenSize: '13-inch',
      color: 'Silver',
      releaseYear: 2022,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-silver-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1664497095569',
    websiteUrl: 'https://www.ebay.com/itm/macbook-pro-m2-touchbar',
    condition: 'Fair',
  },
  {
    id: 7,
    title: 'Used MacBook Pro 16" M1 Pro (2021)',
    description:
      'Used first-generation 16-inch MacBook Pro with M1 Pro chip. In excellent condition with minimal wear. Battery health at 94%. Includes original charger and box.',
    status: 'active',
    createdAt: '2021-10-25T10:10:00Z',
    category: 'MacBook Pro',
    price: 1699,
    score: 9.5,
    specs: {
      processor: 'M1 Pro 10-core',
      ram: '16GB',
      storage: '512GB SSD',
      screenSize: '16-inch',
      color: 'Silver',
      releaseYear: 2021,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202110?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1632788574000',
    websiteUrl: 'https://www.swappa.com/listing/macbook-pro-m1-pro-16',
    condition: 'Excellent',
  },
  {
    id: 8,
    title: 'Used MacBook Pro 14" M1 Pro (2021)',
    description:
      'Pre-owned MacBook Pro 14-inch with M1 Pro chip. Professionally refurbished with 1-year warranty. Includes new battery and fresh installation of macOS.',
    status: 'active',
    createdAt: '2021-10-20T09:30:00Z',
    category: 'MacBook Pro',
    price: 1499,
    score: 9.0,
    specs: {
      processor: 'M1 Pro 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screenSize: '14-inch',
      color: 'Space Gray',
      releaseYear: 2021,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202110?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1632788573000',
    websiteUrl: 'https://www.backmarket.com/macbook-pro-m1-pro-14',
    condition: 'Refurbished',
  },
  {
    id: 9,
    title: 'Used MacBook Pro 13" M1 (2020)',
    description:
      'Used MacBook Pro with first-generation M1 chip. Shows moderate wear with some scratches. Battery health at 82%. Includes charger but no box.',
    status: 'inactive',
    createdAt: '2020-11-10T11:45:00Z',
    category: 'MacBook Pro',
    price: 799,
    score: 8.2,
    specs: {
      processor: 'M1 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screenSize: '13-inch',
      color: 'Space Gray',
      releaseYear: 2020,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-spacegray-select-202011?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603406905000',
    websiteUrl: 'https://www.facebook.com/marketplace/item/macbook-pro-m1-13',
    condition: 'Good',
  },
  {
    id: 10,
    title: 'Used MacBook Pro 16" Intel i9 (2019)',
    description:
      'Pre-owned Intel-based 16-inch MacBook Pro. Last generation before Apple Silicon. Some wear but fully functional. Battery replaced in 2022. Includes charger.',
    status: 'inactive',
    createdAt: '2019-11-15T14:20:00Z',
    category: 'MacBook Pro',
    price: 1199,
    score: 8.5,
    specs: {
      processor: 'Intel Core i9',
      ram: '16GB',
      storage: '1TB SSD',
      screenSize: '16-inch',
      color: 'Space Gray',
      releaseYear: 2019,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16touch-space-select-201911?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1572825197207',
    websiteUrl: 'https://www.ebay.com/itm/macbook-pro-16-intel-i9',
    condition: 'Good',
  },

  // MacBook Air models
  {
    id: 11,
    title: 'Used MacBook Air 15" M2 (2023)',
    description:
      'Lightly used MacBook Air 15-inch with M2 chip. Only 4 months old with minimal usage. No scratches or dents. Includes original packaging and accessories.',
    status: 'active',
    createdAt: '2023-06-05T10:00:00Z',
    category: 'MacBook Air',
    price: 1099,
    score: 9.0,
    specs: {
      processor: 'M2 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screenSize: '15-inch',
      color: 'Midnight',
      releaseYear: 2023,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-midnight-select-202306?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1684518479433',
    websiteUrl: 'https://www.swappa.com/listing/macbook-air-m2-15',
    condition: 'Like New',
  },
  {
    id: 12,
    title: 'Used MacBook Air 13" M2 (2022)',
    description:
      'Used MacBook Air with redesigned M2 chassis. Some light scratches on the bottom. Battery health at 91%. Includes original charger but no box.',
    status: 'active',
    createdAt: '2022-07-08T11:30:00Z',
    category: 'MacBook Air',
    price: 899,
    score: 8.8,
    specs: {
      processor: 'M2 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screenSize: '13-inch',
      color: 'Starlight',
      releaseYear: 2022,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-starlight-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1653084303732',
    websiteUrl: 'https://www.facebook.com/marketplace/item/macbook-air-m2-13',
    condition: 'Very Good',
  },
  {
    id: 13,
    title: 'Used MacBook Air 13" M2 (2022)',
    description:
      'Pre-owned MacBook Air with M2 chip. Professionally refurbished with 90-day warranty. Upgraded configuration with 16GB RAM and 512GB storage.',
    status: 'active',
    createdAt: '2022-07-10T09:45:00Z',
    category: 'MacBook Air',
    price: 1199,
    score: 9.2,
    specs: {
      processor: 'M2 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screenSize: '13-inch',
      color: 'Space Gray',
      releaseYear: 2022,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-spacegray-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1653084303733',
    websiteUrl: 'https://www.backmarket.com/macbook-air-m2-16gb',
    condition: 'Refurbished',
  },
  {
    id: 14,
    title: 'Used MacBook Air 13" M1 (2020)',
    description:
      'Used MacBook Air with first-generation M1 chip. Great condition with minimal wear. Battery health at 89%. Includes original charger and box.',
    status: 'active',
    createdAt: '2020-11-10T12:00:00Z',
    category: 'MacBook Air',
    price: 699,
    score: 8.9,
    specs: {
      processor: 'M1 8-core',
      ram: '8GB',
      storage: '256GB SSD',
      screenSize: '13-inch',
      color: 'Gold',
      releaseYear: 2020,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-gold-select-202011?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603399121000',
    websiteUrl: 'https://www.ebay.com/itm/macbook-air-m1-gold',
    condition: 'Very Good',
  },
  {
    id: 15,
    title: 'Used MacBook Air 13" M1 (2020)',
    description:
      'Used MacBook Air with upgraded 16GB RAM and 512GB storage. Some light scratches but excellent performance. Battery health at 90%. Includes charger.',
    status: 'active',
    createdAt: '2020-11-12T14:30:00Z',
    category: 'MacBook Air',
    price: 899,
    score: 9.0,
    specs: {
      processor: 'M1 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screenSize: '13-inch',
      color: 'Silver',
      releaseYear: 2020,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-silver-select-202011?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603399121000',
    websiteUrl: 'https://www.swappa.com/listing/macbook-air-m1-16gb',
    condition: 'Very Good',
  },
  {
    id: 16,
    title: 'Used MacBook Air 13" Intel i5 (2020)',
    description:
      'Used Intel-based MacBook Air from early 2020. Shows moderate wear with some scratches. Battery health at 80%. Includes aftermarket charger.',
    status: 'inactive',
    createdAt: '2020-03-18T10:15:00Z',
    category: 'MacBook Air',
    price: 499,
    score: 7.5,
    specs: {
      processor: 'Intel Core i5 dual-core',
      ram: '8GB',
      storage: '256GB SSD',
      screenSize: '13-inch',
      color: 'Space Gray',
      releaseYear: 2020,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-spacegray-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603332211000',
    websiteUrl:
      'https://www.facebook.com/marketplace/item/macbook-air-intel-2020',
    condition: 'Fair',
  },
  {
    id: 17,
    title: 'Used MacBook Air 13" Intel i7 (2020)',
    description:
      'Pre-owned high-end Intel MacBook Air with quad-core i7. Professionally refurbished with new battery. Includes 60-day warranty and original charger.',
    status: 'inactive',
    createdAt: '2020-03-20T11:45:00Z',
    category: 'MacBook Air',
    price: 699,
    score: 8.5,
    specs: {
      processor: 'Intel Core i7 quad-core',
      ram: '16GB',
      storage: '512GB SSD',
      screenSize: '13-inch',
      color: 'Silver',
      releaseYear: 2020,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-silver-select-201810?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603332212000',
    websiteUrl: 'https://www.backmarket.com/macbook-air-i7-2020',
    condition: 'Refurbished',
  },
  {
    id: 18,
    title: 'Used MacBook Air 13" M2 (2022)',
    description:
      'Used MacBook Air with M2 chip in Midnight color. Some fingerprint smudges but otherwise excellent condition. Battery health at 95%. Includes original accessories.',
    status: 'active',
    createdAt: '2022-07-15T13:20:00Z',
    category: 'MacBook Air',
    price: 999,
    score: 9.5,
    specs: {
      processor: 'M2 8-core',
      ram: '8GB',
      storage: '512GB SSD',
      screenSize: '13-inch',
      color: 'Midnight',
      releaseYear: 2022,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-midnight-select-202206?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1653084303732',
    websiteUrl: 'https://www.amazon.com/used/macbook-air-m2-midnight',
    condition: 'Excellent',
  },
  {
    id: 19,
    title: 'Used MacBook Air 15" M2 (2023)',
    description:
      'Used MacBook Air 15-inch with upgraded specs. Only 5 months old with AppleCare+ until 2026. Excellent condition with minimal usage. Includes original box and accessories.',
    status: 'active',
    createdAt: '2023-06-10T09:30:00Z',
    category: 'MacBook Air',
    price: 1399,
    score: 9.2,
    specs: {
      processor: 'M2 8-core',
      ram: '16GB',
      storage: '512GB SSD',
      screenSize: '15-inch',
      color: 'Starlight',
      releaseYear: 2023,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-starlight-select-202306?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1684518479434',
    websiteUrl: 'https://www.swappa.com/listing/macbook-air-m2-15-16gb',
    condition: 'Like New',
  },
  {
    id: 20,
    title: 'Used MacBook Air 13" M1 (2020)',
    description:
      'Used MacBook Air with M1 chip and upgraded 512GB storage. Good condition with some minor scratches on the bottom. Battery health at 87%. Includes charger.',
    status: 'active',
    createdAt: '2020-11-15T15:45:00Z',
    category: 'MacBook Air',
    price: 799,
    score: 8.7,
    specs: {
      processor: 'M1 8-core',
      ram: '8GB',
      storage: '512GB SSD',
      screenSize: '13-inch',
      color: 'Space Gray',
      releaseYear: 2020,
    },
    imageUrl:
      'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba-spacegray-select-202011?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1603399121000',
    websiteUrl: 'https://www.ebay.com/itm/macbook-air-m1-512gb',
    condition: 'Good',
  },
];
