// "Updates" section. To post news, add a new object at the TOP of this list
// (newest first) and put its photo in public/media/. `date` is optional.
export interface Update {
  tag: string;
  date?: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}

export const UPDATES: Update[] = [
  {
    tag: 'Milestone',
    date: 'November 14, 2026',
    title: 'AGD3 turns 12',
    text: 'Twelve years of building homes for Filipino families in Bukidnon and Cagayan de Oro. Thank you to every homeowner, partner and team member who has been part of the journey.',
    image: '/media/anniv-12.jpg',
    alt: 'Happy 12th Anniversary, AGD3! November 14, 2026',
  },
  {
    tag: 'Community',
    title: 'Brighter nights at the Dumalahay court',
    text: 'New lights were installed and the basketball boards were repaired at the Dumalahay Subdivision court, giving residents a better place to play and gather.',
    image: '/media/g-court.jpg',
    alt: 'New lights and repaired boards at the Dumalahay Subdivision basketball court',
  },
  {
    tag: 'Turnover',
    title: 'More families move in at San Antonio Homes',
    text: 'More homeowners received their keys at San Antonio Homes in Balubal, Cagayan de Oro. Welcome home!',
    image: '/media/sold-fence.jpg',
    alt: 'New homeowners with the SOLD key in front of their San Antonio home',
  },
];
