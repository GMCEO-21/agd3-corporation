// Photos in the scrolling "More happy homeowners" strip. The strip repeats this list
// once automatically for the seamless loop, so list each photo only once.
export interface HomeownerPhoto {
  src: string;
  alt: string;
  kind: 'sold' | 'signing' | 'turnover';
  /** Label on the photo; defaults to San Antonio Homes / Contract signing */
  caption?: string;
  wide?: boolean;
  position?: string;
}

export const HOMEOWNERS: HomeownerPhoto[] = [
  { src: '/media/to-sold.jpg', alt: 'Family receiving a San Antonio Homes SOLD key in front of their new two-storey home', kind: 'sold', caption: 'San Antonio Homes, Cagayan de Oro' },
  { src: '/media/to-office1.jpg', alt: 'Homeowner receiving an AGD3 house key at the office', kind: 'turnover', caption: 'Turnover day', position: 'center 30%' },
  { src: '/media/to-office2.jpg', alt: 'Homeowner holding the AGD3 house key with staff', kind: 'turnover', caption: 'Turnover day', position: 'center 30%' },
  { src: '/media/to-office3.jpg', alt: 'AGD3 team handing over a house key', kind: 'turnover', caption: 'Turnover day', position: 'center 30%' },
  { src: '/media/sold-family.jpg', alt: 'A family holding the San Antonio Homes SOLD key in their new living room', kind: 'sold' },
  { src: '/media/sign-1.jpg', alt: 'New homeowners with AGD3 staff after signing their contract', kind: 'signing', wide: true },
  { src: '/media/sold-fence.jpg', alt: 'New homeowners with the SOLD key in front of their two-storey San Antonio home', kind: 'sold' },
  { src: '/media/sign-2.jpg', alt: 'A homeowner holding her signed AGD3 documents with staff', kind: 'signing', wide: true },
  { src: '/media/sold-door.jpg', alt: 'A homeowner holding the SOLD key at the door of her new home', kind: 'sold' },
  { src: '/media/sign-3.jpg', alt: 'A homeowner with her signed contract and an AGD3 staff member', kind: 'signing' },
  { src: '/media/sold-couple.jpg', alt: 'A couple holding the San Antonio Homes SOLD key', kind: 'sold', position: 'center 0%' },
];
