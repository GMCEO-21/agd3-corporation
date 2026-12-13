import { contactHref, navFor } from '../data/site';
import { Link, useRouter } from '../lib/router';
import { useMenu } from '../lib/menu';
import { ArrowRight } from './icons';

/** Logo + menu at the top of every page (before the sticky header takes over). */
export default function HeroNav() {
  const { path } = useRouter();
  const { open, setOpen } = useMenu();
  const items = navFor(path);
  return (
    // Hidden while the mobile menu is open, so it doesn't peek out under the sticky header
    <header className="relative z-[2] py-5.5 px-6" style={{ visibility: open ? 'hidden' : 'visible' }}>
      <div className="max-w-[1240px] my-0 mx-auto flex flex-wrap items-center justify-between gap-4">
        <Link className="fade bg-white rounded-[16px] py-2 px-4 shadow-[0_10px_30px_rgba(0,0,0,.25)]" to="/" aria-label="AGD3 Corporation home">
          <img className="h-10.5 block" src="/media/logo.png" alt="AGD3 Corporation" />
        </Link>
        <nav
          className="hnav fade flex flex-wrap gap-y-2 gap-x-7.5 text-[15px] font-semibold items-center [animation-delay:.1s] py-2 pr-2 pl-6.5 rounded-full bg-[rgba(255,255,255,.08)] [border:1px_solid_rgba(255,255,255,.14)] [-webkit-backdrop-filter:blur(12px)] [backdrop-filter:blur(12px)]"
          aria-label="Main"
        >
          {items.map(({ label, to, active }) => (
            <Link key={to} className="nl" to={to} aria-current={active ? 'page' : undefined} style={active ? { color: '#F4B63F' } : undefined}>
              {label}
            </Link>
          ))}{' '}
          <Link className="cta flex items-center gap-2 bg-gold text-navy py-3 px-5.5 rounded-full font-bold" to={contactHref(path)}>
            Contact us
            <ArrowRight size={16} />
          </Link>
        </nav>
        {/* Phones: the menu button (the links above are hidden) */}
        <button
          className="hmb w-11.5 h-11.5 rounded-[50%] [border:1px_solid_rgba(255,255,255,.3)] bg-[rgba(255,255,255,.08)] text-white items-center justify-center cursor-pointer p-0"
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
