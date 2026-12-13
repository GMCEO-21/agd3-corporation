import { ArrowRight, Eyebrow } from '../components/icons';
import { Link } from '../lib/router';

// Homepage: three shortcuts that open the right service on /services (no details repeated here).
const PATHS = [
  {
    q: 'Buying a home?',
    line: 'Our licensed brokers handle the paperwork, from project permits to your housing loan.',
    to: '/services#documents',
    cta: 'See how we help buyers',
  },
  {
    q: 'Own land?',
    line: 'We find the right land and test whether a project makes sense before anything is built.',
    to: '/services#land',
    cta: 'See how we work with landowners',
  },
  {
    q: 'Investing in a project?',
    line: 'A dedicated project director and on-site teams keep every phase on schedule and within budget.',
    to: '/services#construction',
    cta: 'See how we manage projects',
  },
];

export default function ServicePaths() {
  return (
    <section className="relative bg-navy text-white overflow-hidden" id="services">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(64px,7vw,96px)] px-6 flex flex-col gap-11">
        <div className="rv flex flex-wrap justify-between items-end gap-6">
          <div className="flex flex-col gap-4 max-w-[640px]">
            <Eyebrow color="#F4B63F">What we do</Eyebrow>
            <h2 className="h2 text-white">
              From raw land to <span className="text-gold">your keys</span>
            </h2>
          </div>
          <Link className="inline-flex items-center gap-2 text-[15px] font-bold text-white pb-0.5 [border-bottom:2px_solid_#F4B63F]" to="/services">
            See all services
          </Link>
        </div>
        <div className="rv flex flex-wrap gap-y-7">
          {PATHS.map((p, i) => (
            <Link key={p.to} className={`spath flex-[1_1_280px] min-w-0 flex flex-col gap-3 py-2 ${i ? 'spath-n' : 'pr-[clamp(0px,2.5vw,32px)]'}`} to={p.to}>
              <span className="disp text-[clamp(22px,2.2vw,28px)] font-bold leading-[1.15] text-white">{p.q}</span>
              <span className="text-[15px] leading-[1.65] text-[#C8D0E3]">{p.line}</span>
              <span className="spc mt-auto pt-2 inline-flex items-center gap-2 text-[15px] font-bold text-gold">
                {p.cta}
                <ArrowRight size={15} color="#F4B63F" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
