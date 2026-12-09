import { HOMEOWNERS } from '../data/homeowners';

export default function Turnovers() {
  return (
    <section className="bg-white" id="turnovers">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(80px,9vw,120px)] px-6 flex flex-col gap-12">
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
          <p className="m-0 max-w-[440px] text-[17px] leading-[1.7] text-[#4A5368]">
            Every finished home ends the same way: a family receiving their keys. Here are a few of those days.
          </p>
        </div>
        <div className="tgrid">
          <figure className="ph col-[1] row-[1_/_span_2]">
            <img src="/media/to-sold.jpg" alt="Family receiving a San Antonio Homes SOLD key in front of their new two-storey home" />
            <figcaption>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.6" strokeLinejoin="round">
                <path d="M3 11l9-7 9 7M5 10v10h14V10" />
              </svg>
              San Antonio Homes, Cagayan de Oro
            </figcaption>
          </figure>
          <figure className="ph half col-[2] row-[1]">
            <img className="object-[center_30%]" src="/media/to-office1.jpg" alt="Homeowner receiving an AGD3 house key at the office" />
            <figcaption>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.6" strokeLinejoin="round">
                <path d="M3 11l9-7 9 7M5 10v10h14V10" />
              </svg>
              Turnover day
            </figcaption>
          </figure>
          <figure className="ph half col-[3] row-[1]">
            <img className="object-[center_30%]" src="/media/to-office2.jpg" alt="Homeowner holding the AGD3 house key with staff" />
            <figcaption>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.6" strokeLinejoin="round">
                <path d="M3 11l9-7 9 7M5 10v10h14V10" />
              </svg>
              Turnover day
            </figcaption>
          </figure>
          <figure className="ph col-[2] row-[2]">
            <img className="object-[center_30%]" src="/media/to-office3.jpg" alt="AGD3 team handing over a house key" />
            <figcaption>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.6" strokeLinejoin="round">
                <path d="M3 11l9-7 9 7M5 10v10h14V10" />
              </svg>
              Turnover day
            </figcaption>
          </figure>
          <a className="card col-[3] row-[2] rounded-[24px] bg-navy-2 text-white p-7 flex flex-col justify-between gap-4 no-underline" href="#contact">
            <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#F4B63F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="7.5" cy="15.5" r="4.5" />
              <path d="M10.7 12.3 21 2M17 6l3 3M14 9l2 2" />
            </svg>
            <div className="flex flex-col gap-2.5">
              <span className="disp text-[24px] leading-[1.15]">
                Your family could be next.
              </span>
              <span className="text-[15px] leading-[1.6] text-[#C8D0E3]">
                Talk to our team about available homes and lots.
              </span>
            </div>
            <span className="flex justify-between items-center text-[15px] font-bold">
              Start your inquiry
              <span className="go flex-[0_0_44px] h-11 rounded-[50%] bg-brand-red flex items-center justify-center">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </span>
          </a>
        </div>
        <div className="flex flex-col gap-5">
          <div className="rv flex justify-between items-center gap-4">
            <div className="flex items-center gap-3 text-[15px] font-bold text-navy-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-[50%] bg-[#FDECEE]">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              More happy homeowners at San Antonio Homes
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
                      {h.kind === 'sold' ? (
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.6" strokeLinejoin="round">
                          <path d="M3 11l9-7 9 7M5 10v10h14V10" />
                        </svg>
                      ) : (
                        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                        </svg>
                      )}
                      {h.kind === 'sold' ? 'San Antonio Homes' : 'Contract signing'}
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
