// Photos in the scrolling "More happy homeowners" strip. The strip repeats this list
// once automatically for the seamless loop, so list each photo only once.
export interface HomeownerPhoto {
  src: string;
  alt: string;
  kind: 'sold' | 'signing';
  wide?: boolean;
  position?: string;
}

export const HOMEOWNERS: HomeownerPhoto[] = [
  { src: '/media/sold-family.jpg', alt: 'A family holding the San Antonio Homes SOLD key in their new living room', kind: 'sold' },
  { src: '/media/sign-1.jpg', alt: 'New homeowners with AGD3 staff after signing their contract', kind: 'signing', wide: true },
  { src: '/media/sold-fence.jpg', alt: 'New homeowners with the SOLD key in front of their two-storey San Antonio home', kind: 'sold' },
  { src: '/media/sign-2.jpg', alt: 'A homeowner holding her signed AGD3 documents with staff', kind: 'signing', wide: true },
  { src: '/media/sold-door.jpg', alt: 'A homeowner holding the SOLD key at the door of her new home', kind: 'sold' },
  { src: '/media/sign-3.jpg', alt: 'A homeowner with her signed contract and an AGD3 staff member', kind: 'signing' },
  { src: '/media/sold-couple.jpg', alt: 'A couple holding the San Antonio Homes SOLD key', kind: 'sold', position: 'center 0%' },
];
