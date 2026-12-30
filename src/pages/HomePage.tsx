import Hero from '../sections/Hero';
import Stats from '../sections/Stats';
import Communities from '../sections/Communities';
import ServicePaths from '../sections/ServicePaths';
import WhyAgd3 from '../sections/WhyAgd3';
import Updates from '../sections/Updates';
import ContactBanner from '../components/ContactBanner';
import { PAGES } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

const HOLIDAY_ADVISORY_END = Date.parse('2027-01-04T00:00:00+08:00');

/** Homepage: a short overview that follows the menu order, each part linking to its page. */
export default function HomePage() {
  usePageMeta(PAGES['/'].title, PAGES['/'].description, '/');
  return (
    <>
      <div id="top">
        {Date.now() < HOLIDAY_ADVISORY_END && (
          <p className="m-0 bg-gold px-6 py-3 text-center text-[15px] leading-[23px] font-medium text-navy">
            <strong className="font-bold">Holiday Advisory:</strong>{' '}
            Our office is closed on December 30–31, 2026 and January 1–2, 2027. Office resumes on Monday, January 4, 2027. Happy New Year!
          </p>
        )}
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
