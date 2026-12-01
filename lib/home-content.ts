/**
 * Text and pictures of the home page, taken from the client-approved design (spelling and grammar corrected).
 */

export const heroSlides = [
  { title: 'Powering Performance. Driving Excellence.', image: 'hero-1', focus: '68% 50%' },
  { title: 'Driving Quality, Delivering Reliability.', image: 'hero-2', focus: '62% 55%' },
];
export const heroText = 'Delivering quality, innovation and trusted business solutions across diverse industries.';

/** Moving labels along the bottom of the banner. */
export const highlights = [
  { emoji: '🏢', label: 'Established Since 2001' },
  { emoji: '⚙️', label: 'Automotive Solutions' },
  { emoji: '🛢️', label: 'Lubricants Distribution' },
  { emoji: '🌍', label: 'Regional Business Presence' },
  { emoji: '🤝', label: 'Trusted Partnerships' },
  { emoji: '🚚', label: 'Distribution Network' },
  { emoji: '⭐', label: 'Quality & Reliability' },
  { emoji: '📈', label: 'Business Growth' },
  { emoji: '🏗️', label: 'Construction Solutions' },
];

export const company = {
  tagline: 'Driving Excellence, Building Trust',
  eyebrow: 'About Our Company',
  title: 'Al Futooh International Group',
  text: 'Al Futooh International Group has uniquely positioned itself in the heart of the world’s most prolific hydrocarbon provinces as a young and growing licensed distributor for Castrol products in Kuwait. The Group has enjoyed fluid growth, smooth success, accelerated progress and top-notch performance in a market that has responded positively to its products & services. The foundation of Al Futooh International Group was laid when it started operation as a licensed distributor for Castrol lubricants in Kuwait. Established in 2001, Al Futooh International Group has also diversified into Health Quest, the food station for healthy diet food and Auto Quest, the one-stop shop for car care.',
  highlightsTitle: 'Our Company Highlights',
  highlightsText: 'Established in 2001. Building trust and excellence ever since.',
  brandsTitle: '4 Trusted Brands',
  brandsText: 'Castrol, VARTA Battery, Nova, Firestone',
  promise: 'Delivers quality automotive products and reliable solutions through trusted brands like Castrol, VARTA Battery, Nova and Firestone. Committed to quality, performance and customer satisfaction.',
};

export const services = {
  eyebrow: 'Our Services',
  title: ['Get Our Comprehensive', 'Service Offerings'],
  customers: 'We have 40k+ customers worldwide',
  items: [
    {
      name: 'Castrol', slug: 'castrol', image: 'brand-castrol',
      text: 'Delivering advanced lubricant solutions designed to protect engines, enhance performance and ensure reliable operation across diverse automotive applications.',
      points: ['Engine Protection', 'Advanced Lubricants'],
    },
    {
      name: 'Varta Battery', slug: 'varta', image: 'brand-varta',
      text: 'Providing dependable automotive battery solutions designed for reliable starting power, consistent performance and everyday driving needs.',
      points: ['Reliable Power', 'Battery Solutions'],
    },
    {
      name: 'Nova', slug: 'nova', image: 'brand-nova',
      text: 'Offering quality automotive filtration products designed to support cleaner engine performance, effective filtration and dependable operation.',
      points: ['Automotive Filters', 'Engine Care'],
    },
    {
      name: 'Firestone', slug: 'firestone', image: 'brand-firestone',
      text: 'Firestone is a globally recognised tyre brand, delivering high-performance tyres designed for safety, durability, superior grip and a smooth driving experience.',
      points: ['High Grip', 'Safe Driving'],
    },
  ],
};

export const counters = [
  { value: 2001, suffix: '', label: 'Year Established' },
  { value: 4, suffix: '+', label: 'Trusted Brands' },
  { value: 4, suffix: '+', label: 'Subsidiaries' },
  { value: 100, suffix: '+', label: 'Global Clients' },
];

export const video = { id: 'hCZBdYAgYgY', image: 'video' };

export const divisions = {
  eyebrow: 'Our Subsidiaries',
  title: 'Subsidiaries',
  text: 'Through our diverse business divisions, we deliver quality products and services across automotive, food, construction and related sectors, creating value through trusted partnerships and customer commitment.',
  button: 'Explore Subsidiaries',
  items: [
    { name: 'Health Quest', slug: 'health-quest', text: 'Healthy food and diet-focused food services.' },
    { name: 'Auto Quest', slug: 'auto-quest', text: 'Automotive care, oil changes, vehicle check-ups and servicing.' },
    { name: 'Technobat', slug: 'technobat', text: 'Construction and technical solutions.' },
    { name: 'Khida', slug: 'khida', text: 'Exclusive fuel-up service by an associate of ALFIG.' },
  ],
};

export const stories = {
  eyebrow: 'Blog & News',
  title: 'Featured news and insights',
  excerpt: 'Through a combination of data-driven insights and innovative approaches, we work closely with you to develop solutions that fit your needs.',
  items: [
    { image: 'news-1', slug: 'automotive-portfolio', title: 'ALFIG Strengthens Its Automotive Product Portfolio', hoverTitle: 'Auto Quest Expands Its Automotive Service Experience' },
    { image: 'news-2', slug: 'brand-partnerships', title: 'ALFIG Highlights Its Trusted Global Brand Partnerships', hoverTitle: 'ALFIG Highlights Its Trusted Global Brand Partnerships' },
    { image: 'news-3', slug: 'quality-and-innovation', title: 'Driving Excellence Through Quality and Innovation', hoverTitle: 'Driving Excellence Through Quality and Innovation' },
  ],
  date: { day: '23', month: 'JAN' },
  hoverDate: { day: '09', month: 'JAN' },
};

export const partnerBanner = {
  text: 'Together with Trusted Partners, We Build Strong Relationships and Deliver Lasting Value.',
  logos: [
    { name: 'Castrol', image: 'logo-1' },
    { name: 'Varta', image: 'logo-2' },
    { name: 'Nova', image: 'logo-3' },
    { name: 'Firestone', image: 'logo-4' },
  ],
};

/** The satellite map of the approved footer. */
export const mapEmbed =
  'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d487.43264972779605!2d47.93299344970937!3d29.32120741940071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjnCsDE5JzE1LjgiTiA0N8KwNTYnMDAuMyJF!5e1!3m2!1sen!2sin!4v1728549689602!5m2!1sen!2sin';

/** Social media pages. Paste each address between the quotes; while empty the icon leads nowhere, as in the approved design. */
export const social = [
  { name: 'Facebook', icon: 'fb' as const, href: '' },
  { name: 'Instagram', icon: 'ig' as const, href: '' },
  { name: 'YouTube', icon: 'yt' as const, href: '' },
  { name: 'LinkedIn', icon: 'in' as const, href: '' },
  { name: 'Pinterest', icon: 'pt' as const, href: '' },
];
