import PageHero from '../components/PageHero';
import ContactBanner from '../components/ContactBanner';
import Services from '../sections/Services';
import { PAGES } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

export default function ServicesPage() {
  usePageMeta(PAGES['/services'].title, PAGES['/services'].description, '/services');
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="What we do"
        title={
          <>
            From raw land to <span className="text-gold">your keys</span>
          </>
        }
        lead="One in-house team handles the whole real estate lifecycle, so homebuyers, investors and landowners deal with a single company from the first site visit to turnover and beyond."
      />
      <Services />
      <ContactBanner />
    </>
  );
}
