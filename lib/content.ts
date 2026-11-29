/**
 * All website text and data lives here (English).
 * The Arabic text for each string is in lib/ar.ts.
 */
import type { IconName } from '@/components/ui/Icon';

export const site = {
  name: 'Al Futooh International Group',
  year: 2026,
  phones: [
    { display: '(965) 2481 8180', tel: '+96524818180' },
    { display: '(965) 2482 0100', tel: '+96524820100' },
  ],
  whatsapp: 'https://wa.me/96524818180',
  emails: { general: 'alfutooh@alfig.com', sales: 'sales@alfig.com' },
  address: 'Building 35, Street 46, Block 3, Al Shuwaikh, PO Box 449, Safat 13005, Kuwait',
  area: 'Al Shuwaikh, Kuwait',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=29.32121,47.93299',
  castrolGlobal: 'https://www.castrol.com/',
  // Map pin shown on the Contact page (latitude,longitude).
  mapPin: '29.32121,47.93299',
};

export const slides = [
  {
    kicker: 'Licensed Castrol distributor',
    title: 'Trusted lubrication for every engine on the road.',
    text: 'Castrol oils for passenger cars, commercial vehicles, trucking and marine, with quality stock and fair pricing.',
    cta: { label: 'Explore Castrol', href: '/products/castrol' },
    image: 'hero/castrol', focus: '70% 45%',
    alt: 'Castrol GTX engine oil next to an SUV in the desert',
  },
  {
    kicker: 'Varta battery',
    title: 'Reliable starting power, every morning.',
    text: 'Dependable Varta batteries for everyday drivers and demanding fleets.',
    cta: { label: 'Explore Varta', href: '/products/varta' },
    image: 'hero/varta', focus: '70% 60%',
    alt: 'Range of Varta batteries',
  },
  {
    kicker: 'Serving Kuwait since 2001',
    title: 'One group. Everything that keeps you moving.',
    text: 'Lubricants, batteries, filters and tyres, delivered through one dependable group.',
    cta: { label: 'View products', href: '/products' },
    image: 'hero/parts', focus: '60% 70%',
    alt: 'Car parts beside an open road at sunset',
  },
];

export const quickLinks = [
  { icon: 'mail' as IconName, title: 'Send enquiry', sub: 'Get a quick reply', href: '/contact#enquiry' },
  { icon: 'search' as IconName, title: 'Find a product', sub: 'Browse our brands', href: '/products' },
  { icon: 'phone' as IconName, title: 'Call us', sub: site.phones[0].display, href: `tel:${site.phones[0].tel}` },
  { icon: 'wa' as IconName, title: 'WhatsApp', sub: 'Chat with our team', href: site.whatsapp },
  { icon: 'pin' as IconName, title: 'Find us', sub: site.area, href: '/contact#map' },
  { icon: 'globe' as IconName, title: 'Castrol Global', sub: 'Opens in a new tab', href: site.castrolGlobal },
];

/** Buttons that move along the bottom of the home banner. */
export const highlights = [
  { icon: 'cal' as IconName, label: 'Established Since 2001' },
  { icon: 'wrench' as IconName, label: 'Automotive Solutions' },
  { icon: 'drop' as IconName, label: 'Lubricants Distribution' },
  { icon: 'globe' as IconName, label: 'Regional Business Presence' },
  { icon: 'check' as IconName, label: 'Trusted Partnerships' },
  { icon: 'truck' as IconName, label: 'Distribution Network' },
  { icon: 'shield' as IconName, label: 'Quality & Reliability' },
  { icon: 'up-right' as IconName, label: 'Business Growth' },
  { icon: 'building' as IconName, label: 'Construction Solutions' },
];

export const intro = {
  title: 'One group. Many ways to keep your world moving.',
  text: 'Al Futooh International Group began in 2001 as a licensed distributor of Castrol lubricants. Today it is a family of businesses that care for vehicles, fuel them, and build for the region, always with quality products, fair pricing and consistent stock.',
  points: ['Licensed distributor of Castrol', 'Four trusted brands under one roof', 'Service across trucking, cars and marine'],
  stats: [
    { value: '25+', label: 'Years of trust' },
    { value: '4', label: 'Featured brands' },
    { value: '4', label: 'Subsidiaries' },
  ],
};

export const brands = [
  {
    slug: 'castrol', name: 'Castrol', tag: 'Engine oil', icon: 'drop' as IconName,
    short: 'Engine oils and lubricants for cars, trucks and marine engines.',
    banner: 'banners/banner-2',
    about: [
      'Al Futooh International Group is a licensed distributor of Castrol lubricants in Kuwait, and has been since 2001.',
      'The range is designed to protect engines, improve performance and keep vehicles running reliably, from passenger cars to commercial fleets, trucks and marine engines.',
    ],
    points: ['Engine protection', 'Advanced lubricants', 'Cars, trucks and marine'],
  },
  {
    slug: 'varta', name: 'Varta Battery', tag: 'Batteries', icon: 'bolt' as IconName,
    short: 'Long-lasting starter batteries for everyday and heavy use.',
    banner: 'banners/banner-4',
    about: [
      'Varta batteries give dependable starting power and consistent performance for everyday driving.',
      'We supply drivers and fleets, with help choosing the right battery for each vehicle.',
    ],
    points: ['Reliable starting power', 'Consistent performance', 'Everyday and heavy use'],
  },
  {
    slug: 'nova', name: 'Nova', tag: 'Filters', icon: 'spray' as IconName,
    short: 'Automotive filters for cleaner running and engine care.',
    banner: 'about/workshop',
    about: [
      'Nova automotive filters support cleaner engine performance and dependable operation.',
      'Effective filtration helps protect the engine between services.',
    ],
    points: ['Automotive filters', 'Effective filtration', 'Engine care'],
  },
  {
    slug: 'firestone', name: 'Firestone', tag: 'Tyres', icon: 'tyre' as IconName,
    short: 'Tyres built for grip, comfort and long mileage.',
    banner: 'hero/parts',
    about: [
      'Firestone is a globally recognised tyre brand, known for safety, durability and grip.',
      'The tyres are built for everyday roads and a smooth driving experience.',
    ],
    points: ['Strong grip', 'Safe driving', 'Long mileage'],
  },
];

export const strengths = [
  { icon: 'cal' as IconName, title: 'Established 2001', text: 'More than two decades serving drivers and businesses.' },
  { icon: 'shield' as IconName, title: 'Genuine products', text: 'Supplied through licensed and trusted partnerships.' },
  { icon: 'truck' as IconName, title: 'Distribution network', text: 'Consistent stock for fleets, workshops and retail.' },
  { icon: 'wrench' as IconName, title: 'Automotive solutions', text: 'Oils, batteries, filters, tyres and car care.' },
  { icon: 'building' as IconName, title: 'Construction', text: 'Building and infrastructure work through Technobat.' },
  { icon: 'globe' as IconName, title: 'Regional presence', text: 'A growing family of businesses in the region.' },
];

export const subsidiaries = [
  {
    slug: 'auto-quest', name: 'Auto Quest', tags: ['Car care', 'Servicing'],
    short: 'A one-stop car care service for oil changes, checks and upkeep.',
    about: 'Auto Quest is the group’s one-stop shop for car care: oil changes, vehicle check-ups and routine servicing in one visit.',
  },
  {
    slug: 'health-quest', name: 'Health Quest', tags: ['Food', 'Healthy eating'],
    short: 'A healthy-food outlet alongside a vehicle service station.',
    about: 'Health Quest is the group’s food station for healthy and diet-focused meals, so customers can eat well while their vehicle is looked after.',
  },
  {
    slug: 'khida', name: 'Khida', tags: ['Fuel', 'Priority service'],
    short: 'Priority fuelling service at Castrol-exclusive gas stations.',
    about: 'Khida is an associate of the group, offering a priority fuelling service at Castrol-exclusive gas stations.',
  },
  {
    slug: 'technobat', name: 'Technobat', tags: ['Construction', 'Projects'],
    short: 'A construction business delivering buildings and infrastructure.',
    about: 'Technobat provides construction and technical solutions, delivering buildings and infrastructure projects.',
  },
];

export const markets = [
  { name: 'Trucking', text: 'Heavy-duty lubricants for long-haul fleets.', image: 'markets/truck', width: 468, height: 467, fit: 'contain' },
  { name: 'Commercial vehicles', text: 'Reliable supply for vans, buses and equipment.', image: 'markets/commercial', width: 420, height: 420, fit: 'contain' },
  { name: 'Passenger cars', text: 'Oils, batteries, tyres and care for daily drivers.', image: 'markets/car', width: 420, height: 420, fit: 'contain' },
  { name: 'Marine', text: 'Lubrication solutions for vessels and ports.', image: 'markets/marine', width: 600, height: 399, fit: 'cover' },
];

// NOTE: sample news items. Replace with real articles before launch.
export const news = [
  {
    slug: 'new-season-supply', tag: 'Announcement', date: '12 Nov 2026', image: 'banners/banner-1', width: 1100, height: 325, position: '88% 50%',
    title: 'Group strengthens its stock and supply for the new season',
    text: 'More lubricants, batteries and tyres are available to meet growing demand across the region.',
  },
  {
    slug: 'automotive-show', tag: 'Event', date: '28 Oct 2026', image: 'news/show', width: 900, height: 532, position: '60% 50%',
    title: 'Meet our team at the regional automotive show',
    text: 'Visit our team to see the product range and talk about supply for your business.',
  },
  {
    slug: 'partner-workshops', tag: 'Company', date: '05 Oct 2026', image: 'news/workshop', width: 900, height: 600, position: '50% 50%',
    title: 'New partner workshop programme launched',
    text: 'A programme for workshops that want dependable products and support from one supplier.',
  },
];

export const partners = [
  { name: 'Castrol', image: 'partners/castrol', w: 400, h: 118 },
  { name: 'Varta', image: 'partners/varta', w: 265, h: 60 },
  { name: 'BP', image: 'partners/bp', w: 145, h: 175 },
  { name: 'Bridgestone', image: 'partners/bridgestone', w: 265, h: 42 },
  { name: 'Veedol', image: 'partners/veedol', w: 358, h: 110 },
  { name: 'Firestone', image: 'partners/firestone', w: 360, h: 68 },
];

/** Navbar. Every dropdown item points to a real page or section. */
export type NavItem = {
  id: string;
  label: string;
  href: string;
  menu?: { label: string; note?: string; href: string; icon: IconName }[];
};

export const nav: NavItem[] = [
  {
    id: 'home', label: 'Home', href: '/',
    menu: [
      { label: 'Quick actions', href: '/#quick', icon: 'bolt' as IconName },
      { label: 'Who we are', href: '/#about', icon: 'building' as IconName },
      { label: 'Our brands', href: '/#brands', icon: 'drop' as IconName },
      { label: 'Why Al Futooh', href: '/#why', icon: 'shield' as IconName },
      { label: 'Subsidiaries', href: '/#subsidiaries', icon: 'wrench' as IconName },
      { label: 'Markets we serve', href: '/#markets', icon: 'truck' as IconName },
      { label: 'Latest news', href: '/#news', icon: 'cal' as IconName },
      { label: 'Our partners', href: '/#partners', icon: 'check' as IconName },
    ],
  },
  { id: 'about', label: 'About Us', href: '/about' },
  {
    id: 'products', label: 'Products', href: '/products',
    menu: brands.map((b) => ({ label: b.name, note: b.tag, href: `/products/${b.slug}`, icon: b.icon })),
  },
  {
    id: 'subsidiaries', label: 'Subsidiaries', href: '/subsidiaries',
    menu: subsidiaries.map((s) => ({ label: s.name, note: s.tags[0], href: `/subsidiaries#${s.slug}`, icon: 'building' as IconName })),
  },
  { id: 'news', label: 'News', href: '/news' },
  { id: 'partners', label: 'Our Partners', href: '/partners' },
  { id: 'contact', label: 'Contact Us', href: '/contact' },
];
