import { ArrowRight, Eyebrow } from '../components/icons';
import { HEADLINE_AWARD } from '../data/awards';
import { Link } from '../lib/router';

// Homepage summary of the About page: credentials, award and leader.
const TILES = [
  { top: '2014', title: 'SEC-registered developer', sub: 'AGD3 Corporation · Reg. No. CS201433639', icon: 'M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h2M14 9h2M8 13h2M14 13h2' },
  { top: 'HLURB', title: 'Certificates of Completion', sub: 'Dumalahay Subdivision · 2019', icon: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6' },
  { top: 'PRC', title: 'Licensed real estate brokers', sub: 'On our team, under R.A. 9646', icon: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zM9 12l2 2 4-4' },
  { top: '2023', title: 'Golden Globe awardee', sub: `${HEADLINE_AWARD}, Bukidnon`, icon: 'M12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 10.2 6 2h4l2 5 2-5h4l-2.5 8.2', dark: true },
];

export default function WhyAgd3() {
  return (
    <section className="bg-white" id="why">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(56px,6vw,80px)] px-6 flex flex-col gap-10">
        <div className="rv flex flex-wrap justify-between items-end gap-6">
          <div className="flex flex-col gap-4">
            <Eyebrow>Why AGD3</Eyebrow>
            <h2 className="h2 text-navy-2">
              Built on trust <span className="text-brand-red">since 2014</span>
            </h2>
          </div>
          <p className="m-0 max-w-[440px] text-[16px] leading-[1.7] text-[#4A5368]">
            Registered, licensed and recognized: a family-founded developer with the permits and people to see every home through.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4">
          {TILES.map((t) => (
            <div
              key={t.title}
              className={`rv rounded-[24px] p-[clamp(18px,2vw,26px)] flex flex-col gap-2.5 ${t.dark ? 'bg-navy-2 text-white' : 'bg-white text-navy-2 [border:1px_solid_#E4E7EE]'}`}
            >
              <span className={`w-11 h-11 rounded-[12px] flex items-center justify-center ${t.dark ? 'bg-[rgba(244,182,63,.16)]' : 'bg-[#FDECEE]'}`}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={t.dark ? '#F4B63F' : '#C8202F'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={t.icon} />
                </svg>
              </span>
              <span className="disp text-[26px] font-extrabold leading-[1.1] pt-1.5">{t.top}</span>
              <strong className="text-[15px] leading-[1.4]">{t.title}</strong>
              <span className={`text-[14px] leading-[1.55] ${t.dark ? 'text-[#C8D0E3]' : 'text-[#4A5368]'}`}>{t.sub}</span>
            </div>
          ))}
        </div>

        <div className="rv flex flex-wrap items-center justify-between gap-5 py-5 px-6 rounded-[24px] bg-mist">
          <div className="flex items-center gap-4.5 min-w-0 flex-[1_1_480px]">
            <img className="flex-[0_0_72px] w-18 h-18 rounded-[50%] object-cover [border:3px_solid_#F4B63F] box-border bg-white" src="/media/ali-dan-lead.jpg" alt="Ali Dan G. Dumalahay" />
            <div className="flex flex-col gap-1.5 min-w-0 max-w-[620px]">
              <p className="disp m-0 text-[clamp(17px,1.6vw,20px)] font-semibold leading-[1.45] text-navy-2">&ldquo;A home is where a Filipino family&rsquo;s future begins.&rdquo;</p>
              <span className="text-[14px] text-[#4A5368]">
                <strong className="text-navy-2">Ali Dan G. Dumalahay</strong> &middot; Chairman, President &amp; CEO
              </span>
              <Link className="self-start inline-flex items-center gap-1.5 text-[14px] font-bold text-brand-red pt-0.5" to="/about#chairman">
                Read his full message
                <ArrowRight size={14} color="#C8202F" />
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="cta inline-flex items-center gap-2 bg-navy-2 text-white py-[13px] px-5.5 rounded-full text-[15px] font-bold" to="/about">
              Get to know AGD3
              <ArrowRight color="#F4B63F" />
            </Link>
            <Link className="inline-flex items-center gap-2 text-navy-2 py-[13px] px-5.5 rounded-full text-[15px] font-bold [border:1px_solid_#C3CBDA]" to="/about#awards">
              See our awards
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
