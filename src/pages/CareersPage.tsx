import PageHero from '../components/PageHero';
import ContactBanner from '../components/ContactBanner';
import Careers from '../sections/Careers';
import { PAGES } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

export default function CareersPage() {
  usePageMeta(PAGES['/careers'].title, PAGES['/careers'].description, '/careers');
  return (
    <>
      <PageHero
        crumb="Careers"
        eyebrow="Careers"
        title="Build homes with us"
        lead="We are actively looking for hardworking individuals to join our team."
      />
      <Careers />
      <ContactBanner />
    </>
  );
}
