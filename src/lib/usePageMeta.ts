import { useEffect } from 'react';
import { canonicalPagePath } from '../data/site';

const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');

/** Sets the browser tab title, meta description and canonical link for the current page. */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    const set = (selector: string, attr: string, value: string) => {
      const el = document.head.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    if (SITE_URL) {
      const url = SITE_URL + canonicalPagePath(path);
      set('link[rel="canonical"]', 'href', url);
      set('meta[property="og:url"]', 'content', url);
    }
  }, [title, description, path]);
}
