import PageHero from '../components/PageHero';
import ContactBanner from '../components/ContactBanner';
import Communities from '../sections/Communities';
import VideoTours from '../sections/VideoTours';
import Turnovers from '../sections/Turnovers';
import { PAGES } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

interface Props {
  tour: number;
  onSelectTour: (i: number) => void;
  onWatchTour: () => void;
}

export default function CommunitiesPage({ tour, onSelectTour, onWatchTour }: Props) {
  usePageMeta(PAGES['/communities'].title, PAGES['/communities'].description, '/communities');
  return (
    <>
      <PageHero
        crumb="Communities"
        eyebrow="Our communities"
        title="Find your place to grow"
        lead="Our own communities in Malaybalay City and Cagayan de Oro, plus land development we were contracted to carry out."
      />
      <Communities variant="page" />
      <VideoTours index={tour} onSelect={onSelectTour} onWatch={onWatchTour} />
      <Turnovers />
      <ContactBanner />
    </>
  );
}
