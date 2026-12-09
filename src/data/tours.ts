// Video tours shown in the "Video tour" section. Add another object to add a tab.
// teaser = short silent loop in the phone frame; full = video opened by "Watch".
export interface Tour {
  name: string;
  city: string;
  logo: string;
  teaser: string;
  teaserPoster: string;
  full: string;
  fullPoster: string;
  chip1: string;
  chip2: string;
  title: string;
  text: string;
  bullets: string[];
  duration: string;
  watchLabel: string;
  inquireLabel: string;
  /** Optional link to a longer version (e.g. Facebook) */
  externalUrl?: string;
  externalLabel?: string;
}

export const TOURS: Tour[] = [
  {
    name: 'San Antonio Homes',
    city: 'Cagayan de Oro City',
    logo: '/media/logo-sanantonio.png',
    teaser: '/media/teaser.mp4',
    teaserPoster: '/media/teaser-poster.jpg',
    full: '/media/tour.mp4',
    fullPoster: '/media/tour-poster.jpg',
    chip1: 'Solar-equipped',
    chip2: 'Balubal, Cagayan de Oro',
    title: 'Step inside San Antonio Homes',
    text: 'Walk through the model house from the front door up to the bedrooms, then see the whole community from above.',
    bullets: ['A full walkthrough of the two-storey model house', 'Solar panels on every roof', 'Drone views of the community'],
    duration: '3:56',
    watchLabel: 'Watch the full tour',
    inquireLabel: 'Inquire about San Antonio',
  },
  {
    name: 'Dumalahay Subdivision',
    city: 'Malaybalay City',
    logo: '/media/logo-dumalahay.png',
    teaser: '/media/dum-teaser.mp4',
    teaserPoster: '/media/dum-teaser-poster.jpg',
    full: '/media/dum-tour.mp4',
    fullPoster: '/media/dum-tour-poster.jpg',
    chip1: '258 homes planned',
    chip2: 'Casisang, Malaybalay City',
    title: 'Fly over Dumalahay Subdivision',
    text: 'See the whole subdivision from the air, then walk past the entrance and through the streets of the community.',
    bullets: ['Drone views over the whole subdivision', 'A walk from the entrance through the streets', 'The full video with an interview is on Facebook'],
    duration: '1:23',
    watchLabel: 'Watch the highlights',
    inquireLabel: 'Inquire about Dumalahay',
    externalUrl: 'https://www.facebook.com/watch/?v=1646555339395606',
    externalLabel: 'Watch the full 9-minute video on Facebook',
  },
];
