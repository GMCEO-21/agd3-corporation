import Hero from '../sections/Hero';
import Stats from '../sections/Stats';
import Communities from '../sections/Communities';
import ServicePaths from '../sections/ServicePaths';
import WhyAgd3 from '../sections/WhyAgd3';
import Updates from '../sections/Updates';
import ContactBanner from '../components/ContactBanner';
import HolidayAdvisory from '../components/HolidayAdvisory';
import { PAGES } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

/** Homepage: a short overview that follows the menu order, each part linking to its page. */
export default function HomePage() {
  usePageMeta(PAGES['/'].title, PAGES['/'].description, '/');
  return (
    <>
      <div id="top">
        <HolidayAdvisory />
        <Hero />
      </div>
      <Stats />
      <Communities variant="home" />
      <ServicePaths />
      <WhyAgd3 />
      <Updates variant="home" />
      <ContactBanner hiring />
    </>
  );
}
