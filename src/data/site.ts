// Company-wide contact details used across the page.
export const SITE = {
  name: 'AGD3 Corporation',
  phone: '0926-799-1547',
  phoneHref: 'tel:+639267991547',
  email: 'agd3corporation@gmail.com',
};

export interface NavItem {
  label: string;
  /** Page path, e.g. /about */
  to: string;
}

// Menu in the header, the mobile menu, the hero and the footer. Every item is its own page.
export const HOME_LINK: NavItem = { label: 'Home', to: '/' };
export const NAV: NavItem[] = [
  { label: 'Communities', to: '/communities' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'News', to: '/news' },
  { label: 'Careers', to: '/careers' },
];

/** Menu items with the current page marked. */
export function navFor(path: string) {
  return [HOME_LINK, ...NAV].map((item) => ({ ...item, active: item.to === path }));
}

// Page titles and descriptions (browser tab + Google)
export const PAGES = {
  '/': {
    title: 'AGD3 Corporation | House and Lot in Malaybalay City & Cagayan de Oro',
    description:
      'AGD3 Corporation builds planned, affordable communities in Malaybalay City and Cagayan de Oro since 2014: San Antonio Homes and Dumalahay Subdivision. Inquire today.',
  },
  '/communities': {
    title: 'Communities | San Antonio Homes & Dumalahay Subdivision | AGD3 Corporation',
    description:
      'San Antonio Homes in Cagayan de Oro and Dumalahay Subdivision in Malaybalay City: video tours, turnovers and answers to common homebuyer questions.',
  },
  '/services': {
    title: 'Services | Land to Turnover | AGD3 Corporation',
    description:
      'Residential development, land acquisition, planning, construction, documentation and financing help, and property management, all by one in-house team.',
  },
  '/about': {
    title: 'About AGD3 Corporation | Leadership, Credentials and Awards',
    description:
      'Meet AGD3 Corporation: our Chairman, leadership team, SEC and HLURB credentials, and 2023 Golden Globe awards for business excellence.',
  },
  '/news': {
    title: 'News | AGD3 Corporation',
    description: 'Milestones, turnovers and community work from AGD3 Corporation in Malaybalay City and Cagayan de Oro.',
  },
  '/careers': {
    title: 'Careers | AGD3 Corporation',
    description:
      "Join AGD3 Corporation's growing team in Malaybalay City and Cagayan de Oro. See our open roles; we also accept on-the-job trainees.",
  },
  '/contact': {
    title: 'Contact AGD3 Corporation | Send an Inquiry',
    description:
      'Send AGD3 Corporation an inquiry about homes and lots in Malaybalay City and Cagayan de Oro, or call 0926-799-1547. Answers to common questions included.',
  },
} as const;

export type PagePath = keyof typeof PAGES;

/** Netlify serves public pages from directory indexes with trailing slashes. */
export function canonicalPagePath(path: string) {
  return path !== '/' && Object.hasOwn(PAGES, path) ? `${path}/` : path;
}

/** The inquiry form lives on /contact. */
export const contactHref = (path: string) => (path === '/contact' ? '#contact' : '/contact');
