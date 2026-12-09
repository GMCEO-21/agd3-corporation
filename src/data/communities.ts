// Cards in "Our communities". `logo` is optional (Kaiyo has none: it is contracted land development, not an AGD3 project).
export interface Community {
  name: string;
  location: string;
  image: string;
  badge: string;
  logo?: string;
  text: string;
  tags: string[];
  cta: string;
}

export const COMMUNITIES: Community[] = [
  {
    name: 'San Antonio Homes',
    location: 'Balubal, Cagayan de Oro',
    image: '/media/sa-modelhouse-card.jpg',
    badge: '5.1 ha',
    logo: '/media/logo-sanantonio.png',
    text: 'Our newest community: energy-efficient homes with solar panels, green spaces and modern amenities, within 5 km of major employers.',
    tags: ['Anika & Gianna models', 'Townhouse', 'Rowhouse', 'Single firewall'],
    cta: 'Inquire about San Antonio',
  },
  {
    name: 'Dumalahay Subdivision',
    location: 'Casisang, Malaybalay City',
    image: '/media/dum-juliana.jpg',
    badge: '258 homes',
    logo: '/media/logo-dumalahay.png',
    text: 'A tranquil, spacious subdivision near key city amenities, completed with an HLURB Certificate of Completion.',
    tags: ['Juliana Prime model', '3-bedroom', '2-bedroom', 'Row house'],
    cta: 'Inquire about Dumalahay',
  },
  {
    name: 'Kaiyo Ecoverde Homes',
    location: 'Contracted land development',
    image: '/media/kaiyo.jpg',
    badge: 'Contract project',
    text: 'AGD3 was contracted to carry out the land development of Kaiyo Ecoverde Homes, an eco-friendly community built around green infrastructure.',
    tags: ['Land development', 'Contracted work'],
    cta: 'Ask about land development',
  },
];
