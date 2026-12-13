import PageHero from '../components/PageHero';
import ContactBanner from '../components/ContactBanner';
import Updates from '../sections/Updates';
import { PAGES } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

export default function NewsPage() {
  usePageMeta(PAGES['/news'].title, PAGES['/news'].description, '/news');
  return (
    <>
      <PageHero
        crumb="News"
        eyebrow="Updates"
        title="News from AGD3"
        lead="Milestones, turnovers and community work from our team, updated from time to time."
      />
      <Updates variant="page" />
      <ContactBanner />
    </>
  );
}
