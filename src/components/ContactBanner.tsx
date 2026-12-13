import { SITE } from '../data/site';
import { JOBS } from '../data/careers';
import { Link } from '../lib/router';
import { ArrowRight } from './icons';

/** "Let's find your next home" banner at the end of each page. On the homepage it also carries the hiring line. */
const roleList = () => {
  const r = JOBS.map((c) => c.title);
  return r.length > 1 ? `${r.slice(0, -1).join(', ')} and ${r[r.length - 1]}` : r.join('');
};

export default function ContactBanner({ hiring = false }: { hiring?: boolean }) {
  return (
    <section className="bg-white" id="getintouch">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(48px,5vw,64px)] px-6">
        <div className="rv relative overflow-hidden rounded-[28px] bg-navy-2 text-white p-[clamp(32px,5vw,56px)] flex flex-wrap items-center justify-between gap-7">
          <svg className="absolute -right-10 -top-7.5 w-[300px] h-[190px] opacity-[.07]" aria-hidden="true" viewBox="0 0 22 14">
            <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="2" />
          </svg>
          <div className="relative flex flex-col gap-3 max-w-[560px]">
            <h2 className="disp m-0 text-[clamp(26px,2.8vw,34px)] leading-[1.1]">
              Let's find your <span className="text-gold">next home.</span>
            </h2>
            <p className="m-0 text-[16px] leading-[1.7] text-[#C8D0E3]">
              Talk to our team about available homes and lots in Malaybalay City and Cagayan de Oro.
            </p>
            {hiring && (
              <p className="m-0 pt-3.5 [border-top:1px_solid_rgba(255,255,255,.14)] text-[15px] leading-[1.6] text-[#C8D0E3]">
                <strong className="text-white">We&rsquo;re hiring:</strong> {roleList()}.{' '}
                <Link className="text-gold font-bold underline underline-offset-[3px]" to="/careers">
                  See open roles
                </Link>
              </p>
            )}
          </div>
          <div className="relative flex flex-wrap gap-3">
            <Link className="cta inline-flex items-center gap-2 bg-gold text-navy py-3.5 px-6 rounded-full font-bold" to="/contact">
              Send an inquiry
              <ArrowRight size={16} />
            </Link>
            <a className="inline-flex items-center gap-2 text-white py-3.5 px-6 rounded-full font-bold [border:1px_solid_rgba(255,255,255,.3)]" href={SITE.phoneHref}>
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
