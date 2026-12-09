import { useCallback, useEffect, useState } from 'react';
import StickyHeader from './components/StickyHeader';
import BackToTop from './components/BackToTop';
import TourModal from './components/TourModal';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import Chairman from './sections/Chairman';
import Communities from './sections/Communities';
import VideoTours from './sections/VideoTours';
import Turnovers from './sections/Turnovers';
import Services from './sections/Services';
import About from './sections/About';
import Credentials from './sections/Credentials';
import Life from './sections/Life';
import Leadership from './sections/Leadership';
import Updates from './sections/Updates';
import Careers from './sections/Careers';
import Faqs from './sections/Faqs';
import Contact from './sections/Contact';
import { TOURS } from './data/tours';
import { useScrollNav } from './hooks/useScrollNav';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tour, setTour] = useState(0);
  const [watching, setWatching] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeTour = useCallback(() => setWatching(false), []);
  const scroll = useScrollNav(menuOpen, closeMenu);

  // Smooth-scroll for in-page links (#communities, #contact, …)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      {/* Fixed elements live outside the overflow wrapper so they stay fixed on iOS/iPad */}
      <StickyHeader scroll={scroll} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <BackToTop past={scroll.past} progress={scroll.progress} />
      <TourModal tour={TOURS[tour]} open={watching} onClose={closeTour} />

      <div className="w-full min-w-0 overflow-hidden">
        <Hero />
        <Stats />
        <Chairman />
        <Communities />
        <VideoTours index={tour} onSelect={setTour} onWatch={() => setWatching(true)} />
        <Turnovers />
        <Services />
        <About />
        <Credentials />
        <Life />
        <Leadership />
        <Updates />
        <Careers />
        <Faqs />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
