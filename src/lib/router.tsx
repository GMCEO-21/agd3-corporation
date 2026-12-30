import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { canonicalPagePath } from '../data/site';

/**
 * Tiny client-side router for the seven pages (/, /communities, /services, /about, /news, /careers, /contact).
 * - <Link to="/about"> or <Link to="/contact#faqs"> navigates without reloading.
 * - A link with #section scrolls to that section after the page renders.
 * - Netlify serves built pages such as /about/ on direct visits and refreshes.
 */
interface Location {
  path: string;
  hash: string;
}

interface RouterValue extends Location {
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue>({ path: '/', hash: '', navigate: () => {} });

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path) || '/';

const current = (): Location => ({ path: normalize(window.location.pathname), hash: window.location.hash });

function scrollToHash(hash: string, smooth: boolean) {
  const el = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  return !!el;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState<Location>(current);
  const [jump, setJump] = useState(0);

  useEffect(() => {
    const onPop = () => setLoc(current());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.href);
    const next = { path: normalize(url.pathname), hash: url.hash };
    const now = current();
    if (next.path === now.path) {
      // Same page: just scroll (to the section, or to the top)
      if (url.hash !== now.hash) window.history.pushState(null, '', url.pathname + url.hash);
      if (!scrollToHash(url.hash, true)) window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState(null, '', url.pathname + url.hash);
    setLoc(next);
    setJump((n) => n + 1);
  }, []);

  // After a page change: go to the #section, or to the top of the new page
  useLayoutEffect(() => {
    if (!jump) return;
    if (!scrollToHash(loc.hash, false)) window.scrollTo(0, 0);
    // Images above the section can shift it while loading: settle once more
    const t = setTimeout(() => scrollToHash(loc.hash, false), 400);
    return () => clearTimeout(t);
  }, [jump, loc.hash]);

  // First load with a #section in the address (e.g. shared link to /services#land)
  useEffect(() => {
    if (window.location.hash) {
      const t = setTimeout(() => scrollToHash(window.location.hash, false), 300);
      return () => clearTimeout(t);
    }
  }, []);

  return <RouterContext.Provider value={{ ...loc, navigate }}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string };

/** A normal <a href> (works with right-click / new tab) that navigates in-app on a plain click. */
export function Link({ to, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const path = to.split(/[?#]/, 1)[0];
  const href = canonicalPagePath(path) + to.slice(path.length);
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || target) return;
    e.preventDefault();
    navigate(href);
  };
  return <a href={href} target={target} onClick={handle} {...rest} />;
}
