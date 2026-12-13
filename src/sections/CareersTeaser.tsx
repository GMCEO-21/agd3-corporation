import { ArrowRight, Eyebrow } from '../components/icons';
import { JOBS } from '../data/careers';
import { Link } from '../lib/router';

/** Homepage "We're hiring" banner. The full job details are on /careers. */
export default function CareersTeaser() {
  return (
    <section className="relative bg-navy text-white overflow-hidden" id="careers">
      <svg className="absolute -right-15 -bottom-12.5 w-[460px] h-[290px] opacity-[.06]" aria-hidden="true" viewBox="0 0 22 14">
        <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="1.6" />
      </svg>
      <div className="relative max-w-[1240px] my-0 mx-auto py-[clamp(64px,8vw,96px)] px-6 flex flex-wrap items-center justify-between gap-8">
        <div className="rv flex-[1_1_520px] min-w-0 flex flex-col gap-4">
          <Eyebrow color="#F4B63F">Careers</Eyebrow>
          <h2 className="h2 text-white">We're hiring</h2>
          <p className="m-0 text-[18px] leading-[1.7] text-[#C8D0E3] max-w-[560px]">
            We are actively looking for hardworking individuals to join our team. We also accept on-the-job trainees.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {JOBS.map((j) => (
              <span key={j.title} className="text-[14px] font-bold py-2 px-3.5 rounded-full bg-[rgba(255,255,255,.08)] [border:1px_solid_rgba(255,255,255,.16)]">
                {j.title}
              </span>
            ))}
          </div>
        </div>
        <Link className="cta rv inline-flex items-center gap-2.5 bg-gold text-navy py-4 px-7 rounded-full text-[16px] font-bold" to="/careers">
          See open roles
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
