// Apple Silicon chips
type AppleSiliconChip =
  // M1 Family
  | 'M1'
  | 'M1 Pro'
  | 'M1 Max'
  | 'M1 Ultra'

  // M2 Family
  | 'M2'
  | 'M2 Pro'
  | 'M2 Max'
  | 'M2 Ultra'

  // M3 Family
  | 'M3'
  | 'M3 Pro'
  | 'M3 Max'
  | 'M3 Ultra'

  // M4 Family
  | 'M4'
  | 'M4 Pro'
  | 'M4 Max';

// Intel processors commonly found in MacBooks
type IntelProcessor =
  | 'Intel Core i5'
  | 'Intel Core i7'
  | 'Intel Core i9'
  | 'Intel Core m3'
  | 'Intel Core m5'
  | 'Intel Core m7';

// Combined CPU types
type MacbookCPU = AppleSiliconChip | IntelProcessor;

// CPU cores
type CPUCores =
  | '2'
  | '4'
  | '6'
  | '8'
  | '10'
  | '12'
  | '14'
  | '16'
  | '24'
  | '32'
  | '40';

// GPU types
type MacbookGPU =
  | AppleSiliconChip // For integrated GPUs in Apple Silicon
  | 'Intel Iris Plus Graphics'
  | 'Intel UHD Graphics'
  | 'Intel Iris Graphics'
  | 'AMD Radeon Pro'
  | 'AMD Radeon Pro 5300M'
  | 'AMD Radeon Pro 5500M'
  | 'AMD Radeon Pro 5600M'
  | 'AMD Radeon Pro 560X'
  | 'AMD Radeon Pro Vega 16'
  | 'AMD Radeon Pro Vega 20';

// GPU cores
type GPUCores =
  | '7'
  | '8'
  | '9'
  | '10'
  | '14'
  | '16'
  | '19'
  | '20'
  | '24'
  | '30'
  | '32'
  | '38'
  | '40'
  | '48'
  | '64'
  | '76';

// RAM options
type RAM =
  | '4GB'
  | '8GB'
  | '16GB'
  | '24GB'
  | '32GB'
  | '48GB'
  | '64GB'
  | '96GB'
  | '128GB';

// Storage options
type Storage = '128GB' | '256GB' | '512GB' | '1TB' | '2TB' | '4TB' | '8TB';

// Screen sizes
type ScreenSize =
  | '11'
  | '12'
  | '13'
  | '13.3'
  | '13.6'
  | '14'
  | '14.2'
  | '15'
  | '15.3'
  | '16'
  | '16.2'
  | '17';

// Battery cycles (as a string for consistency)
type BatteryCycles = string;

// Battery health (as a percentage string)
type BatteryHealth = `${number}%`;

// MacBook colors
type MacbookColor =
  | 'Silver'
  | 'Space Gray'
  | 'Gold'
  | 'Rose Gold'
  | 'Midnight'
  | 'Starlight'
  | 'Space Black';

export class ListingDetailsDto {
  cpu: MacbookCPU;
  cpu_cores: CPUCores;
  gpu: MacbookGPU;
  gpu_cores: GPUCores;
  ram: RAM;
  storage: Storage;
  screen: ScreenSize;
  battery_cicles: BatteryCycles;
  battery_health: BatteryHealth;
  color: MacbookColor;
}
