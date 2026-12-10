// "Updates" section. To post news, add a new object at the TOP of this list
// (newest first) and put its photo in public/media/. `date` is optional.
// An update with a `video` is shown as a wide featured card above the others.
export interface UpdateVideo {
  /** Short highlight clip shown on the website */
  src: string;
  /** First frame shown before the video plays */
  poster: string;
  /** Length label, e.g. "0:45" */
  duration: string;
  /** Link to the full video (e.g. on Facebook) */
  fullUrl?: string;
  fullLabel?: string;
}

export interface Update {
  tag: string;
  date?: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  video?: UpdateVideo;
}

export const UPDATES: Update[] = [
  {
    tag: 'Turnover',
    title: 'Turnover ceremony at Dumalahay Subdivision',
    text: 'After a year of preparation, patience and anticipation, another family received the keys to their new home at Dumalahay Subdivision. The day was marked with a short program, the signing of the turnover certificate and a ribbon cutting at their front door.',
    image: '/media/dum-turnover-card.jpg',
    alt: 'Turnover ceremony at Dumalahay Subdivision: walking into the new home, the ribbon cutting, and a congratulations cake',
    video: {
      src: '/media/dum-turnover.mp4',
      poster: '/media/dum-turnover-poster.jpg',
      duration: '0:44',
      fullUrl: 'https://www.facebook.com/share/v/1FB3R7YYCP/',
      fullLabel: 'Watch the full video on Facebook',
    },
  },
  {
    tag: 'Milestone',
    date: 'November 14, 2026',
    title: 'AGD3 turns 12',
    text: 'Twelve years of building homes for Filipino families in Bukidnon and Cagayan de Oro. Thank you to every homeowner, partner and team member who has been part of the journey.',
    image: '/media/anniv-12.jpg',
    alt: 'Happy 12th Anniversary, AGD3! November 14, 2026',
  },
];
