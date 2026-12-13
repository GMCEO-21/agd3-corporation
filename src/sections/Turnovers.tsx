import { HOMEOWNERS } from '../data/homeowners';

export default function Turnovers() {
  return (
    <section className="bg-white" id="turnovers">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(56px,6vw,80px)] px-6 flex flex-col gap-12">
        <div className="rv flex flex-wrap justify-between items-end gap-6">
          <div className="flex flex-col gap-4">
            <p className="eb text-brand-red">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#C8202F" strokeWidth="2.6" />
              </svg>
              Keys handed over
            </p>
            <h2 className="h2 text-navy-2">
              Turned over to families
            </h2>
          </div>
          <p className="m-0 max-w-[440px] text-[16px] leading-[1.7] text-[#4A5368]">
            Every finished home ends the same way: a family receiving their keys. Here are a few of those days.
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <div className="rv flex justify-between items-center gap-4">
            <div className="flex items-center gap-3 text-[15px] font-bold text-navy-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-[50%] bg-[#FDECEE]">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              Happy homeowners on turnover day
            </div>
          </div>
          <div className="mq">
            <div className="mqt">
              {[...HOMEOWNERS, ...HOMEOWNERS].map((h, i) => {
                const copy = i >= HOMEOWNERS.length; // second copy keeps the loop seamless
                return (
                  <figure key={i} className={`ph mqc${h.wide ? ' wide' : ''}`} aria-hidden={copy || undefined}>
                    <img src={h.src} alt={copy ? '' : h.alt} loading="lazy" style={h.position ? { objectPosition: h.position } : undefined} />
                    <figcaption>
                      {h.kind !== 'signing' ? (
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.6" strokeLinejoin="round">
                          <path d="M3 11l9-7 9 7M5 10v10h14V10" />
                        </svg>
                      ) : (
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                        </svg>
                      )}
                      {h.caption ?? (h.kind === 'sold' ? 'San Antonio Homes' : 'Contract signing')}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
