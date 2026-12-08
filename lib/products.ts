/**
 * Product catalogue: brand (lib/content.ts) → product → type.
 *
 * To add a product, add it to its brand's list. To give it types (grades, sizes), add "types".
 * Each one needs a picture (800 × 679, white background) named after the slugs:
 *   public/images/products/<brand>/<product>.webp
 *   public/images/products/<brand>/<product>-<type>.webp
 *
 * Sources: Castrol names, specifications and pictures from castrol.com (Arabia); Varta and Firestone from
 * those brands' sites. Their features are summarised from those sites; the Destination LE3 and all Nova
 * features are general wording that still needs checking. Nova: the oil filter is cut from the company's Nova artwork, the air filter is a 3D
 * render and the cartridge filter a drawing (replace both with real photos).
 * Before launch the company must confirm what it sells, and that it may use the brands' pictures.
 */
export type ProductType = {
  slug: string;
  name: string;
  /** e.g. "Full synthetic" */
  kind?: string;
  specs?: string[];
};

export type Product = {
  slug: string;
  name: string;
  short: string;
  /** shown on the product's own page, for products without types */
  kind?: string;
  /** banner picture of this product's pages, when the brand's own does not suit it */
  banner?: string;
  features?: string[];
  types?: ProductType[];
};

/** The picture of a product, or of one of its types. */
export const productImage = (brand: string, product: string, type?: string) => `products/${brand}/${type ? `${product}-${type}` : product}`;

/** One Castrol viscosity grade. */
const grade = (name: string, kind: string, ...specs: string[]): ProductType => ({
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  name,
  kind,
  specs,
});

const full = 'Full synthetic';
const synthetic = 'Synthetic technology';
const mineral = 'Mineral';

export const catalogue: Record<string, Product[]> = {
  castrol: [
    {
      slug: 'edge', name: 'Castrol EDGE', banner: 'hero/parts', short: 'Performance engine oils for demanding and high-performance engines.',
      types: [
        grade('0W-40 A3/B4', full, 'ACEA A3/B3, A3/B4', 'API SN', 'Ford WSS-M2C937-A', 'MB 229.3/229.5', 'Porsche A40', 'VW 502 00/505 00'),
        grade('5W-40 A3/B4', full, 'ACEA A3/B3, A3/B4', 'API SN', 'BMW Longlife-01', 'MB 226.5/229.3/229.5', 'Porsche A40', 'Renault RN0700/RN0710', 'VW 502 00/505 00'),
        grade('5W-30 A5/B5', full, 'ACEA A1/B1, A5/B5', 'API SN', 'ILSAC GF-4', 'Ford WSS-M2C913-C', 'JLR STJLR.03.5003'),
        grade('5W-20', full, 'ACEA A1/B1', 'API SL', 'ILSAC GF-3'),
        grade('10W-60 SN', full, 'ACEA A3/B4', 'API SN'),
        grade('0W-20', full, 'ACEA C5', 'API SN Plus', 'ILSAC GF-5', 'Chrysler MS 6395', 'Ford WSS-M2C947-A/B1', 'GM dexos1 Gen 2'),
        grade('5W-20 U.S', full, 'ACEA C5', 'API SN Plus', 'ILSAC GF-5', 'Chrysler MS 6395', 'Ford WSS-M2C945-A/B1', 'GM dexos1 Gen 2'),
        grade('5W-30 U.S', full, 'ACEA A5/B5, C2', 'API SN Plus', 'Chrysler MS 6395', 'Ford WSS-M2C946-A/B1', 'GM dexos1 Gen 2', 'Honda HTO-06'),
      ],
    },
    {
      slug: 'magnatec', name: 'Castrol MAGNATEC', banner: 'hero/parts', short: 'Engine oils that help reduce wear in stop-start city driving.',
      types: [
        grade('0W-20', full, 'API SP', 'ILSAC GF-6'),
        grade('5W-20', synthetic, 'API SN', 'ILSAC GF-5'),
        grade('5W-30', full, 'API SP', 'ILSAC GF-6'),
        grade('10W-40', synthetic, 'API SN'),
      ],
    },
    {
      slug: 'gtx', name: 'Castrol GTX', short: 'Engine oils that help fight sludge and keep engines cleaner.',
      types: [grade('20W-50', mineral, 'API SL'), grade('10W-30', mineral, 'API SL'), grade('10W-40', synthetic, 'API SL')],
    },
  ],
  varta: [
    { slug: 'dynamic-agm', name: 'VARTA Dynamic AGM', short: 'For cars with start-stop systems and high power needs.',
      kind: 'AGM battery, 12 V',
      features: ['For advanced start-stop systems', 'For vehicles with the highest energy demands', 'Three times the cycle life of a conventional battery', 'Suits modern hybrids and cars with many onboard electrics', 'Meets original equipment (OE) standards', 'Formerly called Silver Dynamic AGM'],
    },
    { slug: 'dynamic-efb', name: 'VARTA Dynamic EFB', short: 'For cars with entry-level start-stop systems.',
      kind: 'EFB (Enhanced Flooded Battery), 12 V',
      features: ['For start-stop vehicles with standard electronics', 'Twice the lifespan of a conventional battery', 'Strong, consistent starting power', 'Suited to city traffic and long drives', 'Meets original equipment (OE) standards', 'Formerly called Silver Dynamic EFB'],
    },
    { slug: 'dynamic-sli', name: 'VARTA Dynamic SLI', short: 'Dependable starting power for cars without start-stop.',
      kind: 'Starter battery (SLI), 12 V',
      features: ['For conventional vehicles without start-stop', 'Covers basic electrical needs', 'Dependable starting power', 'Designed for everyday driving', 'Size and capacity matched to your vehicle'],
    },
  ],
  nova: [
    { slug: 'oil-filters', name: 'Nova Oil Filters', short: 'Help keep engine oil clean between services.',
      kind: 'Spin-on oil filter',
      features: ['Traps dirt and metal particles in the engine oil', 'Helps protect moving engine parts', 'Helps keep oil flowing cleanly between services', 'Best replaced at each oil change', 'Chosen to match your vehicle'],
    },
    { slug: 'air-filters', name: 'Nova Air Filters', short: 'Help keep dust and dirt out of the engine.',
      kind: 'Panel air filter',
      features: ['Pleated paper to catch dust and dirt', 'Helps protect the engine from abrasive particles', 'Supports steady airflow to the engine', 'Best checked at every service', 'Chosen to match your vehicle'],
    },
    { slug: 'cartridge-filters', name: 'Nova Cartridge Filters', short: 'Replaceable pleated filter elements.',
      kind: 'Cartridge filter element',
      features: ['Replaceable pleated filter element', 'Large filtering surface in a compact shape', 'Helps keep impurities out of the system', 'Replaced without changing the housing', 'Chosen to match your vehicle'],
    },
  ],
  firestone: [
    { slug: 'roadhawk-2', name: 'Firestone Roadhawk 2', short: 'Touring tyres for everyday passenger cars.',
      kind: 'Touring tyre for passenger cars',
      features: ['Strong grip on wet roads', 'Longer mileage than the previous Roadhawk', 'Lower rolling resistance to help save fuel or energy', 'Designed for electric vehicles too', 'Wide shoulder tread design', 'Many sipes in the tread pattern'],
    },
    { slug: 'firehawk-sport', name: 'Firestone Firehawk Sport', short: 'Sporty tyres with responsive handling.',
      kind: 'Sports tyre for passenger cars',
      features: ['Sharp steering response', 'Outstanding grip in wet conditions', 'Excellent braking on dry roads', 'Asymmetric, sporty profile', 'High-performance steel reinforcement'],
    },
    { slug: 'destination-le3', name: 'Firestone Destination LE3', short: 'Tyres for SUVs and crossovers.',
      kind: 'Tyre for SUVs and crossovers',
      features: ['Made for everyday road driving', 'All-season tread design', 'Comfortable ride on long journeys', 'Stable handling for taller vehicles', 'Size matched to your vehicle'],
    },
    { slug: 'vanhawk-3', name: 'Firestone Vanhawk 3', short: 'Durable tyres for vans and light commercial use.',
      kind: 'Summer tyre for vans',
      features: ['Longer mileage than the previous Vanhawk', 'Lower rolling resistance to help save fuel or energy', 'Shorter braking distance on wet roads', 'Designed for electric vans too', 'Built for durable, everyday delivery work'],
    },
  ],
};
