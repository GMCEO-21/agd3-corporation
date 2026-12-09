import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { NAV } from '../data/site';
import { CITIES } from '../data/cities';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [pin, setPin] = useState(0);
  const [auto, setAuto] = useState(true);
  const city = CITIES[pin];

  // Map pins switch cities every 5s until the visitor picks one
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setPin((p) => (p + 1) % CITIES.length), 5000);
    return () => clearInterval(t);
  }, [auto]);

  const choose = (i: number) => {
    setAuto(false);
    setPin(i);
  };

  // Soft gold glow follows the mouse
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="relative min-h-[780px] bg-navy text-white overflow-hidden flex flex-col" id="top">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img className="kb w-full h-full object-cover opacity-[.32]" src="/media/hero.jpg" alt="" />
      </div>
      <div className="absolute inset-0 bg-[rgba(10,20,51,.45)]" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none [background:radial-gradient(circle_360px_at_var(--mx,900px)_var(--my,300px),rgba(244,182,63,.15),rgba(244,182,63,0)_70%)]" aria-hidden="true" />
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" viewBox="0 0 1440 780" preserveAspectRatio="xMinYMin slice">
        <g className="beam">
          <polygon points="150,64 1600,-160 1600,340" fill="#F4B63F" opacity=".12" />
          <polygon points="150,64 1600,-30 1600,200" fill="#F4B63F" opacity=".13" />
          <polygon points="150,64 1600,50 1600,116" fill="#FFE4A3" opacity=".2" />
        </g>
        <circle className="glow" cx="150" cy="64" r="22" fill="#FFE4A3" opacity=".8" />
      </svg>
      <header className="relative z-[2] py-5.5 px-6">
        <div className="max-w-[1240px] my-0 mx-auto flex flex-wrap items-center justify-between gap-4">
          <a className="fade bg-white rounded-[16px] py-2 px-4 shadow-[0_10px_30px_rgba(0,0,0,.25)]" href="#top">
            <img className="h-10.5 block" src="/media/logo.png" alt="AGD3 Corporation" />
          </a>
          <nav className="fade flex flex-wrap gap-y-2 gap-x-7.5 text-[15px] font-semibold items-center [animation-delay:.1s] py-2 pr-2 pl-6.5 rounded-full bg-[rgba(255,255,255,.08)] [border:1px_solid_rgba(255,255,255,.14)] [-webkit-backdrop-filter:blur(12px)] [backdrop-filter:blur(12px)]" aria-label="Main">
            {NAV.map(({ id, label }) => (
              <a key={id} className="nl" href={`#${id}`}>
                {label}
              </a>
            ))}
            {" "}
            <a className="cta flex items-center gap-2 bg-gold text-navy py-3 px-5.5 rounded-full font-bold" href="#contact">
              Contact us
              <svg className="ar" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0A1433" strokeWidth="2.6">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </nav>
        </div>
      </header>
      <div className="relative z-[1] grow max-w-[1240px] w-full box-border my-0 mx-auto pt-12 pb-35 px-6 flex flex-wrap items-center justify-between gap-12">
        <div className="flex-[1_1_560px] min-w-0 flex flex-col gap-6">
          <p className="fade m-0 flex items-center gap-3 text-[13px] font-bold tracking-[.16em] uppercase text-gold [animation-delay:.15s]">
            <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">
              <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="2.4" />
            </svg>
            The Beacon in Real Estate Development
          </p>
          <h1 className="m-0 text-[clamp(52px,7vw,92px)] leading-[1] font-extrabold tracking-[-.025em]">
            <span className="relative inline-block [vertical-align:top] mr-[.22em]">
              <span className="inline-block overflow-hidden pb-[.08em]">
                <span className="wr [animation-delay:.25s] text-white">
                  Guiding
                </span>
              </span>
            </span>
            <span className="relative inline-block [vertical-align:top] mr-[.22em]">
              <span className="inline-block overflow-hidden pb-[.08em]">
                <span className="wr [animation-delay:.35s] text-white">
                  families
                </span>
              </span>
            </span>
            <span className="relative inline-block [vertical-align:top] mr-[.22em]">
              <span className="inline-block overflow-hidden pb-[.08em]">
                <span className="wr [animation-delay:.45s] text-gold">
                  home.
                </span>
              </span>
              <svg className="absolute left-0 right-0 bottom-[-.12em] w-full h-[.22em]" aria-hidden="true" viewBox="0 0 250 20" preserveAspectRatio="none">
                <path className="line" d="M4 14 C 70 4, 170 4, 246 12" fill="none" stroke="#F4B63F" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="fade m-0 text-[19px] leading-[1.7] text-[#C8D0E3] max-w-[560px] [animation-delay:.7s]">
            Planned, affordable communities in Malaybalay City and Cagayan de Oro, built by a family-founded developer since 2014.
          </p>
          <div className="fade flex flex-wrap gap-3 [animation-delay:.85s]">
            <a className="cta flex items-center gap-2.5 bg-gold text-navy font-bold text-[16px] py-[17px] px-7.5 rounded-full" href="#communities">
              Explore our communities
              <svg className="ar" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A1433" strokeWidth="2.6">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {" "}
            <a className="ghost flex items-center gap-2.5 [border:2px_solid_rgba(255,255,255,.45)] font-bold text-[16px] py-[15px] px-6.5 rounded-full" href="#contact">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2">
                <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
              </svg>
              Talk to our team
            </a>
          </div>
          <div className="fade flex flex-wrap items-center gap-2.5 [animation-delay:1s] text-[14px] text-[#C8D0E3]">
            <span>
              Find a home in
            </span>
            {" "}
            {CITIES.map((c, i) => (
              <button
                key={c.name}
                className="chip flex items-center gap-2 py-[9px] px-3.5 rounded-full [border:1px_solid_rgba(255,255,255,.25)] bg-transparent text-white font-inherit font-semibold cursor-pointer"
                type="button"
                onClick={() => choose(i)}
              >
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F4B63F" strokeWidth="2.4">
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                </svg>
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="fade flex-[0_1_400px] min-w-0 [animation-delay:1.1s] bg-[rgba(10,20,51,.6)] [border:1px_solid_rgba(255,255,255,.18)] [-webkit-backdrop-filter:blur(14px)] [backdrop-filter:blur(14px)] rounded-[24px] p-5 box-border flex flex-col gap-3.5 shadow-[0_30px_60px_rgba(0,0,0,.3)]">
          <div className="flex justify-between items-center">
            <span className="text-[12px] font-bold tracking-[.14em] uppercase text-gold">
              Where we build
            </span>
            <span className="text-[12px] text-[#C8D0E3]">
              Northern Mindanao
            </span>
          </div>
          <div className="relative w-full aspect-[360/210] rounded-[16px] overflow-hidden bg-[#0C1A42]">
            <svg className="absolute inset-0 w-full h-full" aria-hidden="true" viewBox="0 0 360 210">
              <defs>
                <pattern id="seaDots" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="#2A3D72" />
                </pattern>
              </defs>
              <rect width="360" height="210" fill="url(#seaDots)" />
              <path d="M0 58 C30 50 62 66 92 60 C106 57 112 74 128 76 C142 78 148 60 164 52 C200 36 240 34 282 46 C318 56 342 48 360 40 L360 210 L0 210 Z" fill="#16295E" stroke="#F4B63F" strokeOpacity=".45" strokeWidth="1.2" />
              <g fill="none" stroke="#2E4790" strokeWidth="1.4">
                <path d="M196 150l10-12 10 12M214 160l10-12 10 12M268 132l10-12 10 12M286 148l10-12 10 12M240 186l10-12 10 12" />
              </g>
              <path className="flow" d="M118 88 C150 110 170 120 196 132 C220 142 236 150 252 156" fill="none" stroke="#F4B63F" strokeWidth="2" strokeLinecap="round" />
              <text x="112" y="28" fontFamily="Manrope" fontSize="10" fontStyle="italic" fill="#6F80B5">
                Macajalar Bay
              </text>
              <text x="20" y="150" fontFamily="Manrope" fontSize="9" fontWeight="700" letterSpacing="2" fill="#4F64A0">
                MISAMIS ORIENTAL
              </text>
              <text x="216" y="200" fontFamily="Manrope" fontSize="9" fontWeight="700" letterSpacing="2" fill="#4F64A0">
                BUKIDNON
              </text>
            </svg>
            {CITIES.map((c, i) => {
              const on = pin === i;
              return (
                <button
                  key={c.name}
                  className="absolute [transform:translate(-50%,-50%)] w-11 h-11 [border:0] p-0 bg-transparent cursor-pointer flex items-center justify-center"
                  style={{ left: c.x, top: c.y }}
                  type="button"
                  aria-pressed={on}
                  aria-label={c.pinLabel}
                  onClick={() => choose(i)}
                >
                  <span className="ping absolute w-4.5 h-4.5 rounded-[50%] [border:2px_solid_#F4B63F]" />{' '}
                  <span className="ping absolute w-4.5 h-4.5 rounded-[50%] [border:2px_solid_#F4B63F] [animation-delay:1.1s]" />{' '}
                  <span
                    className="relative rounded-[50%] [border:3px_solid_#fff] box-border shadow-[0_0_18px_rgba(244,182,63,.8)] [transition:width_.3s,height_.3s]"
                    style={{ width: on ? 20 : 14, height: on ? 20 : 14, background: on ? '#F4B63F' : '#C8202F' }}
                  />{' '}
                  <span
                    className="absolute top-10 whitespace-nowrap text-[11px] font-bold py-[3px] px-2 rounded-full [transition:background_.3s,color_.3s]"
                    style={{ background: on ? '#F4B63F' : 'rgba(10,20,51,.8)', color: on ? '#0A1433' : '#fff' }}
                  >
                    {c.name}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-[rgba(255,255,255,.08)]" role="group" aria-label="Choose a city">
            {CITIES.map((c, i) => {
              const on = pin === i;
              return (
                <button
                  key={c.name}
                  className="[border:0] cursor-pointer font-inherit text-[13px] font-bold py-[9px] px-2.5 rounded-full [transition:background_.3s,color_.3s]"
                  style={{ background: on ? '#F4B63F' : 'transparent', color: on ? '#0A1433' : '#fff' }}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(i)}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
          <div key={pin}>
            <div className="fade flex flex-col gap-2.5 [animation-duration:.5s]">
              <div className="flex gap-3 items-center">
                <span className="flex-[0_0_36px] h-9 rounded-[12px] bg-[rgba(244,182,63,.14)] flex items-center justify-center">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4B63F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2M14 9h2M8 13h2M14 13h2" />
                  </svg>
                </span>{' '}
                <span className="flex flex-col gap-px min-w-0">
                  <strong className="text-[14px]">{city.siteTitle}</strong>
                  <span className="text-[12px] text-[#C8D0E3]">{city.siteText}</span>
                </span>
              </div>
              <div className="flex gap-3 items-center">
                <span className="flex-[0_0_auto] h-9 min-w-[36px] rounded-[10px] bg-white flex items-center justify-center py-[3px] px-1.5 box-border">
                  <img className="h-7.5 w-auto max-w-[74px] block" src={city.logo} alt="" />
                </span>{' '}
                <span className="flex flex-col gap-px min-w-0">
                  <strong className="text-[14px]">{city.project}</strong>
                  <span className="text-[12px] text-[#C8D0E3]">{city.projectText}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll absolute left-[50%] bottom-25 -ml-3 w-6 h-9.5 [border:2px_solid_rgba(255,255,255,.4)] rounded-[14px] flex justify-center pt-[7px] box-border" aria-hidden="true">
        <span className="w-1 h-2 rounded-[2px] bg-gold" />
      </div>
    </section>
  );
}
