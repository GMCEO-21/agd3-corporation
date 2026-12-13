import { useCallback, useEffect, useState } from 'react';
import StickyHeader from './components/StickyHeader';
import BackToTop from './components/BackToTop';
import TourModal from './components/TourModal';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NewsPage from './pages/NewsPage';
import CareersPage from './pages/CareersPage';
import CommunitiesPage from './pages/CommunitiesPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import { MenuContext } from './lib/menu';
import NotFoundPage from './pages/NotFoundPage';
import { TOURS } from './data/tours';
import { useScrollNav } from './hooks/useScrollNav';
import { useRouter } from './lib/router';

export default function App() {
  const { path } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tour, setTour] = useState(0);
  const [watching, setWatching] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeTour = useCallback(() => setWatching(false), []);
  const scroll = useScrollNav(menuOpen, closeMenu, path);

  // Close the mobile menu when the page changes
  useEffect(() => setMenuOpen(false), [path]);

  // Smooth-scroll for plain in-page links (#top, #awards, …). Links made with <Link> handle themselves.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector<HTMLElement>(id);
      if (target) {
        e.preventDefault();
        // "Skip to content": move keyboard focus into the page, below the header
        if (id === '#main') {
          // Land on the first section after the page header, so Tab continues from the content
          const first = (document.querySelector('#top')?.nextElementSibling as HTMLElement | null) ?? target;
          first.setAttribute('tabindex', '-1');
          first.focus({ preventScroll: true });
          window.scrollTo({ top: first.getBoundingClientRect().top + window.scrollY - 80 });
          return;
        }
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  let page;
  switch (path) {
    case '/':
      page = <HomePage />;
      break;
    case '/communities':
      page = <CommunitiesPage tour={tour} onSelectTour={setTour} onWatchTour={() => setWatching(true)} />;
      break;
    case '/services':
      page = <ServicesPage />;
      break;
    case '/contact':
      page = <ContactPage />;
      break;
    case '/about':
      page = <AboutPage />;
      break;
    case '/news':
      page = <NewsPage />;
      break;
    case '/careers':
      page = <CareersPage />;
      break;
    default:
      page = <NotFoundPage />;
  }

  return (
    <MenuContext.Provider value={{ open: menuOpen, setOpen: setMenuOpen, past: scroll.past }}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {/* Page change: a thin gold line runs across the top (re-mounts on every page) */}
      <div key={`bar-${path}`} className="pgbar" aria-hidden="true" />
      {/* Fixed elements live outside the overflow wrapper so they stay fixed on iOS/iPad */}
      <StickyHeader scroll={scroll} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <BackToTop past={scroll.past} progress={scroll.progress} />
      <TourModal tour={TOURS[tour]} open={watching} onClose={closeTour} />

      <div className="w-full min-w-0 overflow-hidden">
        <main key={path} id="main" tabIndex={-1} className="pgin">
          {page}
        </main>
        <Footer />
      </div>
    </MenuContext.Provider>
  );
}
