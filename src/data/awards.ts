// "Awards & recognition" (About page). Wording is copied from the trophies.
export const AWARD_EVENT = {
  name: 'Golden Globe Annual Awards',
  date: 'December 15, 2023',
  venue: 'Manila Hotel, Manila City',
  photo: '/media/aw-stage.jpg',
  photoAlt: 'The AGD3 team on stage at the 2023 Golden Globe Annual Awards for Business Excellence',
  conferredBy:
    'National Data Research Examiner and Marketing Services (NADREMS) Inc., Sining at Gabay ng Buhay Foundation (SINAG) Inc., Philippines Best Company.Com, Inc. and Sinag News Magazine',
};

export interface Award {
  category: string;
  title: string;
  recipient: string;
  image: string;
  alt: string;
  /** Dark navy card (used for the company award) */
  featured?: boolean;
}

export const AWARDS: Award[] = [
  {
    category: 'Business Excellence 2023',
    title: 'Best Reliable Real Estate Developer Company',
    recipient: 'Bukidnon Awards · Presented to AGD3 Corporation',
    image: '/media/aw-trophy-agd3.jpg',
    alt: 'Golden Globe 2023 award presented to AGD3 Corporation as Best Reliable Real Estate Developer Company, Bukidnon Awards',
    featured: true,
  },
  {
    category: 'Filipino Achiever 2023',
    title: 'Outstanding & Significant Achievement in Entrepreneurship',
    recipient: 'Presented to Mr. Ali Dan G. Dumalahay, Chairman, President & CEO',
    image: '/media/aw-trophy-ceo.jpg',
    alt: 'Golden Globe 2023 award presented to Mr. Ali Dan G. Dumalahay for Outstanding and Significant Achievement in Entrepreneurship',
  },
];

export const AWARD_PHOTOS = [
  { src: '/media/aw-ceo-stage.jpg', alt: 'Mr. Ali Dan G. Dumalahay receiving the Golden Globe award for Outstanding Filipino Achiever', position: 'center 30%' },
  { src: '/media/aw-group.jpg', alt: 'The AGD3 team with their awards at the Golden Globe Annual Awards venue' },
];

/** One-line mention used under the homepage stats and in "Why AGD3" */
export const HEADLINE_AWARD = 'Best Reliable Real Estate Developer Company';
