import PageHero from '../components/PageHero';
import ContactBanner from '../components/ContactBanner';
import Chairman from '../sections/Chairman';
import About from '../sections/About';
import Leadership from '../sections/Leadership';
import Credentials from '../sections/Credentials';
import Awards from '../sections/Awards';
import Life from '../sections/Life';
import { PAGES } from '../data/site';
import { usePageMeta } from '../lib/usePageMeta';

export default function AboutPage() {
  usePageMeta(PAGES['/about'].title, PAGES['/about'].description, '/about');
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About AGD3"
        title="The Beacon in Real Estate Development"
        lead="A family-founded developer building planned communities in Malaybalay City and Cagayan de Oro since 2014."
      />
      <Chairman />
      <About />
      <Leadership />
      <Credentials />
      <Awards />
      <Life />
      <ContactBanner />
    </>
  );
}
