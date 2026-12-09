// Company-wide contact details used across the page.
export const SITE = {
  name: 'AGD3 Corporation',
  phone: '0926-799-1547',
  phoneHref: 'tel:+639267991547',
  email: 'agd3corporation@gmail.com',
};

// Sections shown in the sticky header and mobile menu (id must match the <section id>).
export const NAV = [
  { id: 'communities', label: 'Communities' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'updates', label: 'Updates' },
  { id: 'careers', label: 'Careers' },
  { id: 'faqs', label: 'FAQs' },
] as const;
