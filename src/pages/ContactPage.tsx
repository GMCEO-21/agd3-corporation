import PageHero from '../components/PageHero';
import ContactFaqs from '../sections/ContactFaqs';
import { PAGES } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

export default function ContactPage() {
  usePageMeta(PAGES['/contact'].title, PAGES['/contact'].description, '/contact');
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact us"
        title={
          <>
            Let&rsquo;s find your <span className="text-gold">next home.</span>
          </>
        }
        lead="Send us a message, visit our main office in Malaybalay, or drop by our project site in Cagayan de Oro."
      />
      <ContactFaqs />
    </>
  );
}
