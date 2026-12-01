/**
 * All website text and data lives here (English).
 */
import type { IconName } from '@/components/ui/Icon';

export const site = {
  name: 'Al Futooh International Group',
  /** The public web address, used by search engines and link previews. Change it when the company domain is live. */
  url: 'https://al-futooh-website.web.app',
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

/** Mission, vision and values shown on the About page. Draft wording: to be approved by the company. */
export const purpose = {
  mission: {
    title: 'Our Mission',
    text: 'To keep Kuwait moving by supplying genuine, trusted products and dependable services, with consistent stock, fair pricing and attentive support for every customer, from a single car owner to a large fleet.',
  },
  vision: {
    title: 'Our Vision',
    text: 'To be the group that customers and partners in Kuwait and the region rely on first, known for quality in automotive products and for building strong, lasting businesses beyond them.',
  },
  values: {
    title: 'Our Values',
    items: [
      { name: 'Quality', icon: 'check' as const, text: 'We offer genuine products from established brands and hold our own services to the same standard.' },
      { name: 'Integrity', icon: 'shield' as const, text: 'We deal honestly, price fairly and keep the commitments we make.' },
      { name: 'Customer focus', icon: 'heart' as const, text: 'We listen, respond quickly and stay with our customers after the sale.' },
      { name: 'Partnership', icon: 'globe' as const, text: 'We build long relationships with our brands, customers and people, and grow together.' },
    ],
  },
};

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
  },
  {
    slug: 'varta', name: 'Varta Battery', tag: 'Batteries', icon: 'bolt' as IconName,
    short: 'Long-lasting starter batteries for everyday and heavy use.',
    banner: 'banners/banner-4',
  },
  {
    slug: 'nova', name: 'Nova', tag: 'Filters', icon: 'spray' as IconName,
    short: 'Automotive filters for cleaner running and engine care.',
    banner: 'about/workshop',
  },
  {
    slug: 'firestone', name: 'Firestone', tag: 'Tyres', icon: 'tyre' as IconName,
    short: 'Tyres built for grip, comfort and long mileage.',
    banner: 'hero/parts',
  },
];

/** site: the company's web address, opened by its "Visit" button (empty opens the Contact page). logo: a picture under public/images without ".webp" (empty shows the photo). */
export const subsidiaries = [
  {
    slug: 'auto-quest', name: 'Auto Quest', tags: ['Car care', 'Servicing'],
    site: 'https://autoquestkw.com/', logo: '', focus: '50% 18%',
    short: 'A one-stop car care service for oil changes, checks and upkeep.',
    about: 'Auto Quest is the group’s one-stop shop for car care: oil changes, vehicle check-ups and routine servicing in one visit.',
  },
  {
    slug: 'health-quest', name: 'Health Quest', tags: ['Food', 'Healthy eating'],
    site: '', logo: '', focus: '50% 45%',
    short: 'A healthy-food outlet alongside a vehicle service station.',
    about: 'Health Quest is the group’s food station for healthy and diet-focused meals, so customers can eat well while their vehicle is looked after.',
  },
  {
    slug: 'khida', name: 'Khida', tags: ['Fuel', 'Priority service'],
    site: '', logo: '', focus: '50% 45%',
    short: 'Priority fuelling service at Castrol-exclusive gas stations.',
    about: 'Khida is an associate of the group, offering a priority fuelling service at Castrol-exclusive gas stations.',
  },
  {
    slug: 'technobat', name: 'Technobat', tags: ['Construction', 'Projects'],
    site: '', logo: '', focus: '50% 40%',
    short: 'A construction business delivering buildings and infrastructure.',
    about: 'Technobat provides construction and technical solutions, delivering buildings and infrastructure projects.',
  },
];

// NOTE: sample news items. Replace with real articles before launch.
/**
 * All news, newest first. Each one has its own page at /news/<slug>.
 * "text" is one string per paragraph. The wording is sample text: replace it with the real articles.
 * "focus" (optional) says which part of the picture to keep, as in CSS object-position.
 */
export const news = [
  {
    slug: 'new-season-supply', tag: 'Announcement', date: '12 Nov 2026', image: 'banners/banner-1', width: 1100, height: 325,
    title: 'Group strengthens its stock and supply for the new season',
    text: ['More lubricants, batteries and tyres are available to meet growing demand across the region. The wider stock helps drivers, workshops and fleet owners find what they need in one place and plan their servicing with confidence. Our team can help you choose the right product for each vehicle and arrange supply to suit your schedule.'],
    focus: 'left center',
  },
  {
    slug: 'automotive-show', tag: 'Event', date: '28 Oct 2026', image: 'news/show', width: 900, height: 532,
    title: 'Meet our team at the regional automotive show',
    text: ['Visit our team to see the product range and talk about supply for your business. It is a chance to see our lubricants, batteries, filters and tyres up close and to ask about the right choice for your vehicles. Our team will be glad to discuss regular orders, fleet requirements and the support we offer to workshops and retailers.'],
    focus: 'center',
  },
  {
    slug: 'partner-workshops', tag: 'Company', date: '05 Oct 2026', image: 'news/workshop', width: 900, height: 600,
    title: 'New partner workshop programme launched',
    text: ['A programme for workshops that want dependable products and support from one supplier. The programme brings together genuine products, consistent stock and attentive service, so workshops can look after their customers with confidence. Partners can ask our team about product selection and delivery.'],
    focus: 'center',
  },
  {
    slug: 'automotive-portfolio', tag: 'Company', date: '23 Jan 2026', image: 'home/news-1', width: 392, height: 509,
    title: 'ALFIG Strengthens Its Automotive Product Portfolio',
    text: ['Al Futooh International Group continues to build its automotive range around trusted names: Castrol lubricants, VARTA batteries, Nova filters and Firestone tyres. Bringing these ranges together means customers can look after the oil, power, filtration and tyres of a vehicle through a single supplier. Genuine products stay the focus.'],
    focus: 'center',
  },
  {
    slug: 'brand-partnerships', tag: 'Partnership', date: '23 Jan 2026', image: 'home/news-2', width: 392, height: 509,
    title: 'ALFIG Highlights Its Trusted Global Brand Partnerships',
    text: ['The group works with established global brands to bring dependable products to drivers, workshops and fleets in Kuwait. These partnerships give customers access to products with a recognised name, along with local advice on choosing and using them. The group values long relationships with its brands.'],
    focus: 'center 45%',
  },
  {
    slug: 'quality-and-innovation', tag: 'Company', date: '23 Jan 2026', image: 'home/news-3', width: 392, height: 509,
    title: 'Driving Excellence Through Quality and Innovation',
    text: ['Quality and steady improvement guide the way the group supplies its products and runs its services. From the products it chooses to the way it serves each customer, the group looks for practical ways to do its work better. This supports its automotive services and wider businesses.'],
    focus: 'center 42%',
  },
];

export const partners = [
  { name: 'Castrol', image: 'partners/castrol', w: 400, h: 118 },
  { name: 'Varta', image: 'partners/varta', w: 265, h: 60 },
  { name: 'BP', image: 'partners/bp', w: 145, h: 175 },
  { name: 'Bridgestone', image: 'partners/bridgestone', w: 265, h: 42 },
  { name: 'Veedol', image: 'partners/veedol', w: 358, h: 110 },
  { name: 'Firestone', image: 'partners/firestone', w: 360, h: 68 },
  { name: 'Nova', image: 'home/logo-3', w: 176, h: 76 },
];

/** Navbar. Every item points to a real page. */
export const nav = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About Us', href: '/about' },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'subsidiaries', label: 'Subsidiaries', href: '/subsidiaries' },
  { id: 'news', label: 'News', href: '/news' },
  { id: 'partners', label: 'Our Partners', href: '/partners' },
  { id: 'contact', label: 'Contact Us', href: '/contact' },
];
