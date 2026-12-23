export type PageId =
  | 'home'
  | 'about'
  | 'menu'
  | 'venue'
  | 'services'
  | 'gallery'
  | 'reviews'
  | 'contact';

export interface NavPageConfig {
  id: PageId;
  label: string;
  hash: string;
  title: string;
  shortDesc: string;
}

export const NAV_PAGES: NavPageConfig[] = [
  {
    id: 'home',
    label: 'Home',
    hash: '#/',
    title: 'Liberty Grand Marquee | Premier Wedding Venue Faisalabad',
    shortDesc: 'Welcome to Faisalabad’s grand luxury marquee.',
  },
  {
    id: 'about',
    label: 'About',
    hash: '#/about',
    title: 'About Us | Liberty Grand Marquee',
    shortDesc: 'Our story, signature highlights & why families choose us.',
  },
  {
    id: 'menu',
    label: 'Menu',
    hash: '#/menu',
    title: 'Official Menu & Packages | Liberty Grand Marquee',
    shortDesc: 'Original menu card, Packages A–I, desserts & live counters.',
  },
  {
    id: 'venue',
    label: 'Venue',
    hash: '#/venue',
    title: 'Venue Features & Planner | Liberty Grand Marquee',
    shortDesc: 'Grand hall amenities & interactive guest estimator.',
  },
  {
    id: 'services',
    label: 'Services',
    hash: '#/services',
    title: 'Services & Event Hosting | Liberty Grand Marquee',
    shortDesc: 'Barat, Walima, Mehndi, engagements & corporate galas.',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    hash: '#/gallery',
    title: 'Photo Gallery | Liberty Grand Marquee',
    shortDesc: 'Explore exterior views, grand hall, stage & dining setups.',
  },
  {
    id: 'reviews',
    label: 'Reviews',
    hash: '#/reviews',
    title: 'Guest Reviews | Liberty Grand Marquee',
    shortDesc: 'Authentic testimonials & feedback from happy families.',
  },
  {
    id: 'contact',
    label: 'Contact',
    hash: '#/contact',
    title: 'Contact & Booking | Liberty Grand Marquee',
    shortDesc: 'Book your event date, directions & location map.',
  },
];

export function parsePageFromHash(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (!cleaned || cleaned === 'home') return 'home';

  const aliases: Record<string, PageId> = {
    about: 'about',
    'why-choose-us': 'about',
    menu: 'menu',
    venue: 'venue',
    'venue-features': 'venue',
    planner: 'venue',
    services: 'services',
    gallery: 'gallery',
    reviews: 'reviews',
    contact: 'contact',
    location: 'contact',
    booking: 'contact',
    'booking-form': 'contact',
  };

  return aliases[cleaned] ?? 'home';
}

export function getPageConfig(pageId: PageId): NavPageConfig {
  return NAV_PAGES.find((page) => page.id === pageId) ?? NAV_PAGES[0];
}
