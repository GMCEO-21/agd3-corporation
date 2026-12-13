import { COMMUNITIES } from '../data/communities';
import { Link } from '../lib/router';
import { ArrowRight } from '../components/icons';

/** Community cards. "home": with the section heading and a link to /communities. "page": cards only (the page header has the title). */
export default function Communities({ variant = 'home' }: { variant?: 'home' | 'page' }) {
  return (
    <section className="bg-mist" id="communities">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(56px,6vw,80px)] px-6 flex flex-col gap-12">
        {variant === 'home' ? (
        <div className="rv flex flex-wrap justify-between items-end gap-6">
            <div className="flex flex-col gap-4">
              <p className="eb text-brand-red">
                <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                  <path d="M1 13 11 2l10 11" fill="none" stroke="#C8202F" strokeWidth="2.6" />
                </svg>
                Our communities
              </p>
              <h2 className="h2 text-navy-2">
                Find your place to grow
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3.5 max-w-[440px]">
              <p className="m-0 text-[16px] leading-[1.7] text-[#4A5368]">
                Our own communities in Malaybalay City and Cagayan de Oro, plus land development we were contracted to carry out.
              </p>
              <Link className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-red" to="/communities">
                Video tours and turnovers
                <ArrowRight size={15} color="#C8202F" />
              </Link>
            </div>
          </div>
        ) : (
          <h2 className="sr">Our communities</h2>
        )}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5">
          {COMMUNITIES.map((c) => (
            <Link key={c.name} className="card rv relative bg-white rounded-[24px] overflow-hidden flex flex-col" to="/contact">
              <div className="relative h-60 overflow-hidden bg-navy-2">
                <img className="w-full h-full object-cover block" src={c.image} alt={c.name} />
                <span className="shine absolute top-0 bottom-0 left-0 w-[40%] [background:linear-gradient(90deg,rgba(255,228,163,0),rgba(255,228,163,.5),rgba(255,228,163,0))]" aria-hidden="true" />
                <span className="absolute right-4 top-4 text-[12px] font-bold py-1.5 px-3 rounded-full bg-white text-navy-2">{c.badge}</span>
                {c.logo && (
                  <span className="lbadge absolute left-4 top-4 bg-white rounded-[14px] py-1.5 px-2.5 shadow-[0_10px_24px_rgba(10,20,51,.25)] flex">
                    <img className="h-10 w-auto max-w-[150px] block" src={c.logo} alt={`${c.name} logo`} />
                  </span>
                )}
              </div>
              <div className="p-7 flex flex-col gap-3 grow">
                <span className="text-[13px] font-bold text-brand-red">{c.location}</span>
                <h3 className="disp m-0 text-[26px] leading-[1.1] text-navy-2">{c.name}</h3>
                <p className="m-0 text-[15px] leading-[1.65] text-[#4A5368]">{c.text}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {c.tags.map((t) => (
                    <span key={t} className="flex items-center gap-1.5 text-[13px] font-semibold py-[7px] px-3 rounded-full bg-mist text-navy-2">
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.6" strokeLinejoin="round">
                        <path d="M3 11l9-7 9 7M5 10v10h14V10" />
                      </svg>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-4.5 [border-top:1px_solid_#EEF0F4] flex justify-between items-center">
                  <span className="text-[15px] font-bold text-navy-2">{c.cta}</span>
                  <span className="go flex-[0_0_44px] h-11 rounded-[50%] bg-navy-2 flex items-center justify-center">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
