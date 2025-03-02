# NestJS Application with Nginx and PostgreSQL

A modern web application featuring NestJS backend, Nginx reverse proxy, and PostgreSQL database, all containerized with Docker.

## Technologies Used

- **Backend:**

  - [NestJS](https://nestjs.com/) - A progressive Node.js framework
  - [Prisma](https://www.prisma.io/) - Next-generation ORM
  - [JWT](https://jwt.io/) - JSON Web Token authentication

- **Database:**

  - [PostgreSQL](https://www.postgresql.org/) - Relational database

- **Proxy:**

  - [Nginx](https://nginx.org/) - High-performance HTTP server and reverse proxy

- **Containerization:**
  - [Docker](https://www.docker.com/) - Containerization platform
  - [Docker Compose](https://docs.docker.com/compose/) - Multi-container orchestration

## Project Structure

```
├── nginx/
│   ├── Dockerfile
│   └── default.conf
├── server/
│   ├── src/
│   ├── prisma/
│   ├── Dockerfile
│   └── .env.sample
├── docker-compose.yml
└── README.md
```

## Prerequisites

- Docker and Docker Compose installed on your system
- Git (optional)

## Getting Started

1. Clone the repository:

```bash
git clone <repository-url>
cd <project-directory>
```

2. Environment Setup:

   - Copy the sample environment file:

   ```bash
   cp server/.env.sample server/.env
   ```

   - Update the environment variables in `server/.env`:
     - Set `JWT_SECRET_KEY`
     - Verify `DATABASE_URL` (default should work with Docker setup)

3. Start the application:

```bash
docker compose up -d
```

This will start:

- PostgreSQL database on port 5432 (internal)
- NestJS server
- Nginx reverse proxy on port 80

4. Access the application:
   - The application will be available at `http://localhost`
   - All requests will be proxied through Nginx to the NestJS server

## Development

- View logs:

```bash
docker compose logs -f
```

- Rebuild containers:

```bash
docker compose up -d --build
```

- Stop the application:

```bash
docker compose down
```

## API Documentation

The application includes:

- User authentication with JWT
- Protected routes using Guards
- Database integration with Prisma ORM

## License

[MIT License](LICENSE)

## Add test data to database

```postgresql
-- Insert sample data into listings table
INSERT INTO public.listings (id, created_at, updated_at, deleted, url, title, website, product_type)
VALUES
  -- Electronics
  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '30 days', CURRENT_TIMESTAMP - INTERVAL '30 days', false,
   'https://hardverapro.hu/kinalat/apro/pc_szamitogep/barebone/187612',
   'ASRock DeskMini X300 AM4 Mini PC Barebone', 'hardverapro', 'computer'),

  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '25 days', CURRENT_TIMESTAMP - INTERVAL '20 days', false,
   'https://hardverapro.hu/kinalat/apro/alaplap/amd/186543',
   'ASUS ROG STRIX B550-F GAMING WiFi II motherboard', 'hardverapro', 'motherboard'),

  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '20 days', CURRENT_TIMESTAMP - INTERVAL '15 days', false,
   'https://hardverapro.hu/kinalat/apro/videokartya/nvidia/194321',
   'EVGA GeForce RTX 3070 XC3 ULTRA GAMING 8GB GDDR6', 'hardverapro', 'gpu'),

  -- Smartphones
  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '15 days', CURRENT_TIMESTAMP - INTERVAL '15 days', false,
   'https://hardverapro.hu/kinalat/apro/mobil/apple/193845',
   'Apple iPhone 13 Pro Max 256GB Sierra Blue', 'hardverapro', 'smartphone'),

  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '10 days', CURRENT_TIMESTAMP - INTERVAL '8 days', false,
   'https://hardverapro.hu/kinalat/apro/mobil/samsung/197652',
   'Samsung Galaxy S22 Ultra 5G 512GB Phantom Black', 'hardverapro', 'smartphone'),

  -- Peripherals
  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '7 days', CURRENT_TIMESTAMP - INTERVAL '7 days', false,
   'https://hardverapro.hu/kinalat/apro/monitor/198734',
   'LG UltraGear 27GP850-B 27" QHD 165Hz Gaming Monitor', 'hardverapro', 'monitor'),

  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '5 days', CURRENT_TIMESTAMP - INTERVAL '4 days', false,
   'https://hardverapro.hu/kinalat/apro/billentyuzet/199002',
   'Keychron Q1 QMK Custom Mechanical Keyboard', 'hardverapro', 'keyboard'),

  -- Deleted item
  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '60 days', CURRENT_TIMESTAMP - INTERVAL '14 days', true,
   'https://hardverapro.hu/kinalat/apro/processzor/intel/182119',
   'Intel Core i9-12900K 5.2GHz Processor', 'hardverapro', 'cpu'),

  -- Audio
  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP - INTERVAL '3 days', false,
   'https://hardverapro.hu/kinalat/apro/audio/fejhallgato/199321',
   'Sony WH-1000XM4 Wireless Noise Cancelling Headphones', 'hardverapro', 'headphones'),

  (gen_random_uuid(), CURRENT_TIMESTAMP - INTERVAL '1 day', CURRENT_TIMESTAMP - INTERVAL '1 day', false,
   'https://hardverapro.hu/kinalat/apro/audio/hangfal/199432',
   'Audioengine A5+ Wireless Powered Speakers', 'hardverapro', 'speakers');
```

```postgresql
-- Insert sample data into listing_descriptions table
INSERT INTO public.listing_descriptions (
  id, created_at, updated_at, deleted, price, description,
  details, posted_at, location, "listingId"
)
VALUES
  -- ASRock DeskMini X300
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '30 days',
    CURRENT_TIMESTAMP - INTERVAL '30 days',
    false,
    85000,
    'Eladó egy alig használt ASRock DeskMini X300 barebone PC. Tökéletes állapotban, eredeti dobozában, tartozékokkal. Kompakt méretű, ideális otthoni vagy irodai használatra.',
    '{"condition": "mint", "warranty": "6 months left", "included": ["original box", "power cable", "manual"], "color": "black"}',
    CURRENT_TIMESTAMP - INTERVAL '31 days',
    'Budapest',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/pc_szamitogep/barebone/187612')
  ),

  -- ASUS ROG STRIX motherboard
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '25 days',
    CURRENT_TIMESTAMP - INTERVAL '20 days',
    false,
    62000,
    'Eladó ASUS ROG STRIX B550-F GAMING WiFi II alaplap. 2 hónapot használtam, hibátlan, garanciális. PCI-E 4.0, WiFi 6, 2.5G LAN, USB 3.2 Gen 2.',
    '{"socket": "AM4", "chipset": "B550", "form_factor": "ATX", "memory_slots": 4, "max_memory": "128GB", "condition": "like new"}',
    CURRENT_TIMESTAMP - INTERVAL '26 days',
    'Debrecen',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/alaplap/amd/186543')
  ),

  -- EVGA RTX 3070
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '20 days',
    CURRENT_TIMESTAMP - INTERVAL '15 days',
    false,
    225000,
    'EVGA GeForce RTX 3070 XC3 ULTRA GAMING 8GB GDDR6 videokártya eladó. Megkímélt állapot, dobozában, számlával. Bányászatra nem használtam, játékra és munkára volt.',
    '{"memory": "8GB GDDR6", "cuda_cores": 5888, "boost_clock": "1770 MHz", "power": "220W", "ports": ["3x DisplayPort 1.4a", "1x HDMI 2.1"], "cooling": "triple fan"}',
    CURRENT_TIMESTAMP - INTERVAL '21 days',
    'Szeged',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/videokartya/nvidia/194321')
  ),

  -- iPhone 13 Pro Max
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '15 days',
    CURRENT_TIMESTAMP - INTERVAL '15 days',
    false,
    380000,
    'Apple iPhone 13 Pro Max 256GB, Sierra Blue színben. Hibátlan állapot, minden tartozékával, dobozában. AppleCare+ 2023 novemberig. Akkumulátor állapota 93%.',
    '{"storage": "256GB", "display": "6.7 inch Super Retina XDR", "processor": "A15 Bionic", "camera": "12MP triple", "battery_health": "93%", "ios_version": "16.5"}',
    CURRENT_TIMESTAMP - INTERVAL '16 days',
    'Budapest',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/mobil/apple/193845')
  ),

  -- Samsung Galaxy S22 Ultra
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '10 days',
    CURRENT_TIMESTAMP - INTERVAL '8 days',
    false,
    340000,
    'Samsung Galaxy S22 Ultra 5G 512GB Phantom Black. 9 hónapos, makulátlan állapotban. Mindig tokban használva, kijelzőn védőfólia. Jótállás még érvényes, dobozában minden tartozékkal.',
    '{"storage": "512GB", "ram": "12GB", "display": "6.8 inch Dynamic AMOLED 2X", "processor": "Exynos 2200", "camera": "108MP quad", "battery": "5000mAh"}',
    CURRENT_TIMESTAMP - INTERVAL '11 days',
    'Győr',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/mobil/samsung/197652')
  ),

  -- LG Monitor
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '7 days',
    CURRENT_TIMESTAMP - INTERVAL '7 days',
    false,
    129000,
    'LG UltraGear 27GP850-B 27" QHD gaming monitor eladó. 165Hz frissítés, 1ms válaszidő, G-Sync kompatibilis. HDR10, sRGB 98%. Hibátlan állapot, számlával rendelkezik.',
    '{"panel": "IPS", "resolution": "2560x1440", "refresh_rate": "165Hz", "response_time": "1ms", "ports": ["2x HDMI", "1x DisplayPort", "2x USB 3.0"], "adaptive_sync": "G-Sync Compatible"}',
    CURRENT_TIMESTAMP - INTERVAL '8 days',
    'Pécs',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/monitor/198734')
  ),

  -- Keychron Keyboard
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '5 days',
    CURRENT_TIMESTAMP - INTERVAL '4 days',
    false,
    45000,
    'Keychron Q1 QMK mechanikus billentyűzet eladó. Gateron Brown kapcsolókkal, RGB háttérvilágítással. Hot-swappable, alumínium ház. Alig használt, dobozában minden tartozékkal.',
    '{"layout": "75%", "switches": "Gateron Brown", "keycaps": "Double-shot PBT", "connectivity": "USB-C", "rgb": true, "hotswap": true, "case": "aluminum"}',
    CURRENT_TIMESTAMP - INTERVAL '6 days',
    'Miskolc',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/billentyuzet/199002')
  ),

  -- Intel CPU (deleted)
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '60 days',
    CURRENT_TIMESTAMP - INTERVAL '14 days',
    true,
    165000,
    'Intel Core i9-12900K processzor, 5.2GHz turbo, 16 mag/24 szál. Dobozában, számlával, garanciával. Csak tesztelve volt, sosem OC-zva.',
    '{"cores": 16, "threads": 24, "base_clock": "3.2GHz", "turbo_clock": "5.2GHz", "socket": "LGA1700", "tdp": "125W", "cooler": "not included"}',
    CURRENT_TIMESTAMP - INTERVAL '61 days',
    'Székesfehérvár',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/processzor/intel/182119')
  ),

  -- Sony Headphones
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '3 days',
    CURRENT_TIMESTAMP - INTERVAL '3 days',
    false,
    85000,
    'Sony WH-1000XM4 zajszűrős fejhallgató, fekete színben. 3 hónapot használtam, kifogástalan állapotban. Doboz, töltőkábel, hordtáska, adapter mind megvan.',
    '{"connectivity": "Bluetooth 5.0", "noise_cancelling": true, "battery_life": "30 hours", "touch_controls": true, "multipoint": true, "foldable": true, "app_support": "Sony Headphones Connect"}',
    CURRENT_TIMESTAMP - INTERVAL '4 days',
    'Kecskemét',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/audio/fejhallgato/199321')
  ),

  -- Audioengine Speakers
  (
    gen_random_uuid(),
    CURRENT_TIMESTAMP - INTERVAL '1 day',
    CURRENT_TIMESTAMP - INTERVAL '1 day',
    false,
    115000,
    'Audioengine A5+ Wireless hangfalak eladók. Fekete színű, aktív monitorsugárzók. Beépített DAC, 24bit/48kHz. Bluetooth 5.0 és analóg bemenet. Gyönyörű hangzás, alig használt.',
    '{"frequency_response": "50Hz-22kHz", "power": "150W total", "inputs": ["Bluetooth", "RCA", "3.5mm mini-jack"], "dimensions": "10.75 × 7 × 9 inches", "weight": "15.4 lbs"}',
    CURRENT_TIMESTAMP - INTERVAL '2 days',
    'Nyíregyháza',
    (SELECT id FROM public.listings WHERE url = 'https://hardverapro.hu/kinalat/apro/audio/hangfal/199432')
  );
```
