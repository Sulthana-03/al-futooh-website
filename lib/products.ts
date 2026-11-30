/**
 * Product catalogue: brand (lib/content.ts) → product → type.
 *
 * To add a product, add it to its brand's list. To give it types (grades, sizes), add "types".
 * Each one needs a picture (800 × 679, white background) named after the slugs:
 *   public/images/products/<brand>/<product>.webp
 *   public/images/products/<brand>/<product>-<type>.webp
 *
 * Sources: Castrol names, specifications and pictures from castrol.com (Arabia); Varta and Firestone from
 * those brands' sites. Nova: the oil filter is cut from the company's Nova artwork, the air filter is a 3D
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
      slug: 'edge', name: 'Castrol EDGE', short: 'Performance engine oils for demanding and high-performance engines.',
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
      slug: 'magnatec', name: 'Castrol MAGNATEC', short: 'Engine oils that help reduce wear in stop-start city driving.',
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
    { slug: 'dynamic-agm', name: 'VARTA Dynamic AGM', short: 'For cars with start-stop systems and high power needs.' },
    { slug: 'dynamic-efb', name: 'VARTA Dynamic EFB', short: 'For cars with entry-level start-stop systems.' },
    { slug: 'dynamic-sli', name: 'VARTA Dynamic SLI', short: 'Dependable starting power for cars without start-stop.' },
  ],
  nova: [
    { slug: 'oil-filters', name: 'Nova Oil Filters', short: 'Help keep engine oil clean between services.' },
    { slug: 'air-filters', name: 'Nova Air Filters', short: 'Help keep dust and dirt out of the engine.' },
    { slug: 'cartridge-filters', name: 'Nova Cartridge Filters', short: 'Replaceable pleated filter elements.' },
  ],
  firestone: [
    { slug: 'roadhawk-2', name: 'Firestone Roadhawk 2', short: 'Touring tyres for everyday passenger cars.' },
    { slug: 'firehawk-sport', name: 'Firestone Firehawk Sport', short: 'Sporty tyres with responsive handling.' },
    { slug: 'destination-le3', name: 'Firestone Destination LE3', short: 'Tyres for SUVs and crossovers.' },
    { slug: 'vanhawk-3', name: 'Firestone Vanhawk 3', short: 'Durable tyres for vans and light commercial use.' },
  ],
};
