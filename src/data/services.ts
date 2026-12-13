// Services accordion ('What we do'). The first one starts open.
export interface Service {
  /** Used in links like /services#land */
  id: string;
  title: string;
  audience: string;
  text: string;
  bullets: string[];
  example: string;
  image: string;
}

export const SERVICES: Service[] = [
  {
    id: 'residential',
    title: 'Residential Development',
    audience: 'For homebuyers',
    text: 'We plan and build complete residential communities, from the subdivision layout to each house model, designed for comfort, security and long-term value.',
    bullets: ['Single-family homes', 'Townhouses and rowhouses', 'Single-firewall homes', 'Lots and house & lot packages'],
    example: 'Dumalahay Subdivision in Malaybalay is designed for 258 homes in three models.',
    image: '/media/sanantonio.jpg',
  },
  {
    id: 'land',
    title: 'Land Acquisition & Feasibility',
    audience: 'For landowners & investors',
    text: 'Before anything is built, we find the right land and test whether a project makes sense, so every development stands on a solid foundation.',
    bullets: ['Site identification and acquisition', 'Market potential analysis', 'Feasibility studies', 'Regulatory compliance checks'],
    example: '15 hectares acquired across Casisang, Malaybalay and Balubal–Lumbia, Cagayan de Oro.',
    image: '/media/hero.jpg',
  },
  {
    id: 'planning',
    title: 'Planning & Architectural Design',
    audience: 'For communities',
    text: 'Our planners and architects shape layouts, roads, green spaces and homes together, using sustainable design practices from day one.',
    bullets: ['Urban and subdivision planning', 'Architectural design of house models', 'Green spaces and amenities', 'Energy-efficient design'],
    example: 'AGD3 was contracted for the land development of Kaiyo Ecoverde Homes.',
    image: '/media/aerial.jpg',
  },
  {
    id: 'construction',
    title: 'Construction & Project Management',
    audience: 'For every project',
    text: 'A dedicated project director and on-site teams oversee every phase of building so homes are finished on schedule, within budget and to standard.',
    bullets: ['Scheduling and budget control', 'On-site supervision', 'Quality and safety standards', 'Turnover of finished units'],
    example: 'Dumalahay Subdivision received its HLURB Certificate of Completion in 2019.',
    image: '/media/construction.jpg',
  },
  {
    id: 'documents',
    title: 'Documentation, Permits & Financing',
    audience: 'For homebuyers',
    text: 'Buying a home comes with paperwork. Our licensed brokers handle it in-house, from project permits to helping you apply for your housing loan.',
    bullets: ['Permitting and licensing', 'Housing loan application to funders', 'Land title conversion', 'Buyer documentation'],
    example: 'Our team includes licensed real estate brokers.',
    image: '/media/dumalahay.jpg',
  },
  {
    id: 'sustainability',
    title: 'Sustainability & Property Management',
    audience: 'For homeowners',
    text: 'We help communities stay efficient and well-kept long after turnover, so homes keep their value for years to come.',
    bullets: ['Solar and energy-saving solutions', 'Green building materials', 'Waste reduction strategies', 'Property and community upkeep'],
    example: 'Homes at San Antonio Homes are equipped with solar panels to cut energy costs.',
    image: '/media/kaiyo.jpg',
  },
];
