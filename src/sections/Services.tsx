import { useState } from 'react';
import { SERVICES } from '../data/services';

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative bg-navy text-white overflow-hidden" id="services">
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="xMinYMin slice">
        <g fill="#F4B63F">
          <polygon points="-40,900 900,0 1200,0" opacity=".05" />
          <polygon points="-40,900 1300,0 1440,0" opacity=".04" />
        </g>
      </svg>
      <div className="relative max-w-[1240px] my-0 mx-auto py-[clamp(80px,9vw,120px)] px-6 flex flex-wrap gap-y-12 gap-x-16">
        <div className="rv flex-[1_1_340px] min-w-0 flex flex-col gap-4">
          <p className="eb text-gold">
            <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
              <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="2.6" />
            </svg>
            What we do
          </p>
          <h2 className="h2">
            From raw land to{" "}
            <span className="text-gold">
              your keys
            </span>
          </h2>
          <p className="mt-2 mb-0 mx-0 max-w-[440px] text-[17px] leading-[1.7] text-[#C8D0E3]">
            One in-house team handles the whole real estate lifecycle, so homebuyers, investors and landowners deal with a single company from the first site visit to turnover and beyond.
          </p>
        </div>
        <div className="flex-[2_1_560px] min-w-0 [border-top:1px_solid_rgba(255,255,255,.18)]">
          {SERVICES.map((svc, i) => {
            const on = open === i;
            return (
              <div key={svc.title} className="row [border-bottom:1px_solid_rgba(255,255,255,.18)]">
                <button className="reset box-border w-full cursor-pointer py-6.5 px-2 flex items-center gap-6" type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                  <span className="text-[13px] font-bold text-gold w-8">{String(i + 1).padStart(2, '0')}</span>{' '}
                  <span className="disp grow text-[clamp(21px,2.3vw,27px)] font-bold">{svc.title}</span>
                  <svg className="[transition:transform_.35s]" style={{ transform: `rotate(${on ? 45 : 0}deg)` }} aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F4B63F" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
                {on && (
                  <div className="fade pt-0 pb-8 pr-2 pl-16 flex flex-wrap gap-7 [animation-duration:.6s]">
                    <div className="flex-[1_1_320px] min-w-0 flex flex-col gap-4">
                      <span className="self-start text-[12px] font-bold tracking-[.1em] uppercase text-navy bg-gold py-1.5 px-3 rounded-full">{svc.audience}</span>
                      <p className="m-0 text-[16px] leading-[1.7] text-[#C8D0E3]">{svc.text}</p>
                      <ul className="m-0 p-0 list-none grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-y-2.5 gap-x-5">
                        {svc.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-[15px] leading-[1.5]">
                            <span className="flex-[0_0_8px] w-2 h-2 rounded-[50%] bg-gold mt-[7px] shadow-[0_0_0_4px_rgba(244,182,63,.15)]" aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-3.5 py-3.5 px-4.5 rounded-[14px] bg-[rgba(244,182,63,.12)] [border:1px_solid_rgba(244,182,63,.35)]">
                        <span className="text-[12px] font-bold tracking-[.1em] uppercase text-gold whitespace-nowrap">In action</span>
                        <span className="text-[15px] leading-[1.5]">{svc.example}</span>
                      </div>
                    </div>
                    <div className="flex-[0_1_240px] min-w-[200px] h-65 rounded-[24px] overflow-hidden bg-[#1A3470]">
                      <img className="w-full h-full object-cover mix-blend-luminosity opacity-[.9]" src={svc.image} alt={svc.title} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
