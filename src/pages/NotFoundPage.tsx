import HeroNav from '../components/HeroNav';
import { ArrowRight } from '../components/icons';
import { Link } from '../lib/router';
import { usePageMeta } from '../lib/usePageMeta';

export default function NotFoundPage() {
  usePageMeta('Page not found | AGD3 Corporation', 'This page does not exist on the AGD3 Corporation website.', '/404');
  return (
    <section className="relative bg-navy text-white overflow-hidden min-h-[70vh] flex flex-col" id="top">
      <HeroNav />
      <div className="max-w-[1240px] w-full box-border my-auto mx-auto py-20 px-6 flex flex-col items-start gap-5">
        <h1 className="h2 m-0 text-white">Page not found</h1>
        <p className="m-0 text-[16.5px] leading-[1.7] text-[#C8D0E3]">The page you're looking for doesn't exist or has moved.</p>
        <Link className="cta inline-flex items-center gap-2 bg-gold text-navy py-3.5 px-6 rounded-full font-bold" to="/">
          Back to the homepage
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
