import { NAV } from '../data/site';
import type { ScrollNav } from '../hooks/useScrollNav';
import { ArrowRight } from './icons';

interface Props {
  scroll: ScrollNav;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}

export default function StickyHeader({ scroll, menuOpen, setMenuOpen }: Props) {
  const visible = scroll.barShown || menuOpen;
  const t = visible ? 'translateY(0)' : 'translateY(-110%)';

  return (
    <header
      className="sbar fixed top-0 left-0 right-0 z-[60] bg-[rgba(10,20,51,.94)] [-webkit-backdrop-filter:blur(14px)] [backdrop-filter:blur(14px)] text-white shadow-[0_10px_30px_rgba(10,20,51,.25)]"
      style={{ transform: t, WebkitTransform: t }}
      aria-label="Site navigation"
    >
      <div className="max-w-[1240px] my-0 mx-auto py-2.5 px-6 flex items-center justify-between gap-5">
        <a className="bg-white rounded-[12px] py-[5px] px-3 flex-[0_0_auto]" href="#top" aria-label="AGD3 Corporation, back to top">
          <img className="h-7.5 block" src="/media/logo.png" alt="AGD3 Corporation" />
        </a>

        <nav className="snav" aria-label="Sections">
          {NAV.map(({ id, label }) => {
            const on = scroll.active === id;
            return (
              <a key={id} className="sl" style={{ color: on ? '#F4B63F' : '#fff' }} href={`#${id}`} aria-current={on ? 'true' : 'false'}>
                {label}
                <i style={{ transform: `scaleX(${on ? 1 : 0})` }} aria-hidden="true" />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a className="cta sinq flex items-center gap-2 bg-gold text-navy py-2.5 px-5 rounded-full text-[14px] font-bold" href="#contact">
            <span>
              Inquire<span className="inow"> now</span>
            </span>
            <ArrowRight />
          </a>{' '}
          <button
            className="mbtn w-10.5 h-10.5 rounded-[50%] [border:1px_solid_rgba(255,255,255,.2)] bg-transparent text-white items-center justify-center cursor-pointer p-0"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
              <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>

      {/* Reading progress */}
      <div className="h-0.5 bg-[rgba(255,255,255,.08)]" aria-hidden="true">
        <div className="h-full [background:linear-gradient(90deg,#C8202F,#F4B63F)]" style={{ width: `${(scroll.progress * 100).toFixed(1)}%` }} />
      </div>

      {menuOpen && (
        <nav className="mpanel flex flex-col pt-2 pb-4.5 px-4" aria-label="Sections">
          {NAV.map(({ id, label }) => {
            const on = scroll.active === id;
            return (
              <a
                key={id}
                className="flex justify-between items-center py-3.5 px-3 rounded-[14px] text-[17px] font-bold"
                style={{ color: on ? '#F4B63F' : '#fff' }}
                href={`#${id}`}
                aria-current={on ? 'true' : 'false'}
                onClick={() => setMenuOpen(false)}
              >
                {label}
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
