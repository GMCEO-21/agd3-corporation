import { useEffect, useRef } from 'react';
import { TOURS } from '../data/tours';
import { Link } from '../lib/router';

interface Props {
  index: number;
  onSelect: (i: number) => void;
  onWatch: () => void;
}

export default function VideoTours({ index, onSelect, onWatch }: Props) {
  const tour = TOURS[index];
  const teaser = useRef<HTMLVideoElement>(null);

  // Restart the muted preview whenever the tab changes
  useEffect(() => {
    teaser.current?.play().catch(() => {});
  }, [index]);

  return (
    <section className="relative bg-navy text-white overflow-hidden" id="tour">
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g className="beam origin-[380px_450px]">
          <polygon points="380,450 1600,120 1600,780" fill="#F4B63F" opacity=".06" />
          <polygon points="380,450 1600,330 1600,570" fill="#FFE4A3" opacity=".07" />
        </g>
      </svg>
      <div className="relative max-w-[1240px] my-0 mx-auto py-[clamp(56px,6vw,80px)] px-6">
        <div className="tgrid2">
          <div className="relative flex justify-center">
            <div className="rv phone">
              <video ref={teaser} key={tour.teaser} src={tour.teaser} poster={tour.teaserPoster} autoPlay muted loop playsInline aria-label={`Short silent preview of ${tour.name}`} />
              <button className="playb absolute left-[50%] top-[50%] -mt-10 mb-0 mr-0 -ml-10 w-20 h-20 rounded-[50%] [border:0] bg-gold cursor-pointer flex items-center justify-center shadow-[0_16px_40px_rgba(0,0,0,.4)]" type="button" onClick={onWatch} aria-label={`Play the full ${tour.name} video`}>
                <span className="ping absolute inset-0 rounded-[50%] bg-gold" aria-hidden="true" />
                <span className="relative flex ml-1">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#0A1433">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                  </svg>
                </span>
              </button>
              {" "}
              <span className="absolute left-5.5 bottom-6.5 text-[12px] font-bold py-1.5 px-3 rounded-full bg-[rgba(10,20,51,.75)] [-webkit-backdrop-filter:blur(6px)] [backdrop-filter:blur(6px)]">
                Preview · tap to watch
              </span>
            </div>
            <span className="flt absolute left-0 top-[18%] flex items-center gap-2 text-[13px] font-bold py-2.5 px-4 rounded-full bg-white text-navy-2 shadow-[0_18px_40px_rgba(0,0,0,.3)]">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F4B63F" strokeWidth="2.4" strokeLinejoin="round">
                <path d="M3 11l9-7 9 7M5 10v10h14V10" />
              </svg>
              <span>{tour.chip1}</span>
            </span>
            {" "}
            <span className="flt absolute right-0 bottom-[20%] [animation-delay:-2.5s] flex items-center gap-2 text-[13px] font-bold py-2.5 px-4 rounded-full bg-brand-red text-white shadow-[0_18px_40px_rgba(0,0,0,.3)]">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4">
                <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>{tour.chip2}</span>
            </span>
          </div>
          <div className="rv flex flex-col gap-6">
            <p className="eb text-gold">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="2.6" />
              </svg>
              Video tour
            </p>
            <p className="vlab">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F4B63F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
              Choose a community to tour
            </p>
            <div className="vtabs" role="tablist" aria-label="Choose a video tour">
              {TOURS.map((t, i) => {
                const on = i === index;
                return (
                  <button key={t.name} className={`vtab${on ? ' on' : ''}`} type="button" role="tab" aria-selected={on} onClick={() => onSelect(i)}>
                    <span className="vtag">{on ? 'Now showing' : 'Tap to watch'}</span>
                    <span className="vlogo">
                      <img src={t.logo} alt="" />
                    </span>
                    <span>
                      <span className="vname">{t.name}</span>
                      <span className="vsub">{t.city}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <h2 className="h2 text-white">{tour.title}</h2>
            <p className="m-0 text-[16.5px] leading-[1.7] text-[#C8D0E3] max-w-[520px]">{tour.text}</p>
            <div className="flex flex-col gap-3.5 text-[16px] font-semibold">
              {tour.bullets.map((b) => (
                <span key={b} className="flex items-center gap-3">
                  <span className="flex-[0_0_8px] h-2 rounded-[50%] bg-gold" aria-hidden="true" />
                  {b}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="cta flex items-center gap-2.5 [border:0] cursor-pointer font-inherit bg-gold text-navy font-bold text-[16px] py-[17px] px-7 rounded-full" type="button" onClick={onWatch}>
                <span className="flex w-6.5 h-6.5 rounded-[50%] bg-navy items-center justify-center">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="#F4B63F">
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                  </svg>
                </span>
                <span>{tour.watchLabel}</span>
                <span className="font-semibold opacity-[.7]">{tour.duration}</span>
              </button>
              {" "}
              <Link className="cta flex items-center gap-2 font-bold text-[16px] py-[17px] px-6.5 rounded-full [border:1.5px_solid_rgba(255,255,255,.3)] text-white" to="/contact">
                <span>{tour.inquireLabel}</span>
                <svg className="ar" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            {tour.externalUrl && (
              <a className="fbl inline-flex items-center gap-2 text-[15px] font-semibold text-[#C8D0E3] self-start" href={tour.externalUrl} target="_blank" rel="noopener">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="#C8D0E3">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
                </svg>
                {tour.externalLabel}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8D0E3" strokeWidth="2.4">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
