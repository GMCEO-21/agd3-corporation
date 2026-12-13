import type { ReactNode } from 'react';
import HeroNav from './HeroNav';
import { Eyebrow } from './icons';
import { Link } from '../lib/router';

interface Props {
  crumb: string;
  eyebrow: string;
  title: ReactNode;
  lead: string;
}

/** Navy header for About, News and Careers (same menu as the homepage hero). */
export default function PageHero({ crumb, eyebrow, title, lead }: Props) {
  return (
    <section className="relative bg-navy text-white overflow-hidden" id="top">
      <svg className="absolute -right-15 -bottom-10 w-[520px] h-[330px] opacity-[.06]" aria-hidden="true" viewBox="0 0 22 14">
        <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="1.6" />
      </svg>
      <HeroNav />
      <div className="relative z-[1] max-w-[1240px] my-0 mx-auto pt-[clamp(32px,4vw,52px)] pb-[clamp(48px,5.5vw,72px)] px-6 flex flex-col gap-4.5">
        <nav className="fade flex items-center gap-2 text-[14px] font-semibold text-[#C8D0E3]" aria-label="Breadcrumb">
          <Link className="text-[#C8D0E3]" to="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-gold" aria-current="page">
            {crumb}
          </span>
        </nav>
        <div className="fade [animation-delay:.1s]">
          <Eyebrow color="#F4B63F">{eyebrow}</Eyebrow>
        </div>
        <h1 className="h2 fade m-0 text-white max-w-[820px] [animation-delay:.2s]">{title}</h1>
        <p className="fade m-0 max-w-[620px] text-[16.5px] leading-[1.7] text-[#C8D0E3] [animation-delay:.3s]">{lead}</p>
      </div>
    </section>
  );
}
