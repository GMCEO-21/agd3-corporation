import { useEffect, useState } from 'react';
import { STATS } from '../data/stats';
import { HEADLINE_AWARD } from '../data/awards';
import { Medal } from '../components/icons';
import { Link } from '../lib/router';

// Years count up from 19 below (2014 starts at 1995); other numbers count from 0.
const start = (v: number) => (v > 1000 ? v - 19 : 0);

function useCountUp(delay = 1200, duration = 1600) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const timer = setTimeout(() => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const x = Math.min(1, (now - t0) / duration);
        setP(1 - Math.pow(1 - x, 3));
        if (x < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [delay, duration]);
  return p;
}

export default function Stats() {
  const p = useCountUp();
  return (
    <div className="relative z-[3] max-w-[1240px] -mt-16 mb-0 mx-auto py-0 px-6 box-border">
      <div className="fade stats bg-white rounded-[24px] shadow-[0_24px_60px_rgba(10,20,51,.14)] grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] [animation-delay:1.2s] overflow-hidden">
        {STATS.map((s) => (
          <div key={s.label} className="py-6.5 px-7.5 flex flex-col gap-1.5 shadow-[-1px_0_0_#E4E7EE]">
            <span className="disp font-extrabold text-[40px] leading-[1] text-navy-2">
              <span>{Math.round(start(s.value) + (s.value - start(s.value)) * p)}</span>
              <span className="text-brand-red">{s.suffix}</span>
            </span>
            <span className="text-[14px] text-[#4A5368]">{s.label}</span>
          </div>
        ))}
      </div>
      <Link className="fade mt-4.5 mb-2.5 mx-auto flex justify-center items-center gap-2.5 flex-wrap text-center text-[14px] font-semibold text-[#4A5368] [animation-delay:1.4s]" to="/about#awards">
        <Medal size={18} color="#C8A23A" />
        <span>
          Awarded <strong className="text-navy-2">{HEADLINE_AWARD}</strong> (Bukidnon) at the 2023 Golden Globe Annual Awards
        </span>
      </Link>
    </div>
  );
}
