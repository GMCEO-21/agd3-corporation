import { Medal } from '../components/icons';
export default function Leadership() {
  return (
    <section className="bg-white" id="leadership">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(56px,6vw,80px)] px-6 flex flex-col gap-12">
        <div className="rv flex flex-wrap justify-between items-end gap-6">
          <div className="flex flex-col gap-4">
            <p className="eb text-brand-red">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#C8202F" strokeWidth="2.6" />
              </svg>
              Leadership
            </p>
            <h2 className="h2 text-navy-2">
              The people behind{" "}
              <span className="text-brand-red">
                every home
              </span>
            </h2>
          </div>
          <p className="m-0 max-w-[440px] text-[16px] leading-[1.7] text-[#4A5368]">
            Led by our Chairman, President and CEO, with a management team that oversees every project.
          </p>
        </div>
        <div className="relative">
          <div className="lgrid">
            <article className="lcard rv bg-navy-2 text-white rounded-[24px] p-7 flex flex-col gap-5 shadow-[0_24px_50px_rgba(10,20,51,.18)] overflow-hidden">
              <div className="flex justify-between items-center">
                <span className="text-[13px] font-bold text-gold">
                  Board &amp; executive
                </span>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F4B63F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 20h20M4 20V10l4 3 4-7 4 7 4-3v10" />
                </svg>
              </div>
              <div className="lwho flex items-center gap-4.5">
                <span className="relative flex-[0_0_96px] h-24">
                  <span className="absolute -inset-1.5 rounded-[50%] [border:1.5px_dashed_rgba(244,182,63,.7)]" aria-hidden="true" />
                  <img className="relative block w-24 h-24 rounded-[50%] object-cover [border:4px_solid_#F4B63F] box-border bg-white" src="/media/ali-dan-lead.jpg" alt="Ali Dan G. Dumalahay" />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="disp m-0 text-[22px] leading-[1.15]">
                    Ali Dan G. Dumalahay
                  </h3>
                  <span className="text-[14px] font-semibold text-gold">
                    Chairman, President & CEO
                  </span>
                </div>
              </div>
              <p className="m-0 pt-4.5 [border-top:1px_solid_rgba(255,255,255,.14)] text-[15px] leading-[1.6] text-[#C8D0E3]">
                Sets AGD3's vision and direction and leads the company from the top.
              </p>
              <a className="self-start inline-flex items-center gap-2 text-[13px] font-bold leading-[1.35] text-navy bg-gold py-2 px-3.5 rounded-[14px]" href="#awards">
                <Medal color="#0A1433" />
                <span>Golden Globe 2023 · Outstanding Filipino Achiever in Entrepreneurship</span>
              </a>
            </article>
            <article className="lcard rv bg-white text-navy [border:1px_solid_#E4E7EE] rounded-[24px] p-7 flex flex-col gap-5 shadow-[0_10px_30px_rgba(10,20,51,.06)]">
              <div className="flex justify-between items-center">
                <span className="text-[13px] font-bold text-brand-red">
                  Management
                </span>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C8202F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 7h18v13H3zM8 7V4h8v3M3 13h18" />
                </svg>
              </div>
              <div className="lwho flex items-center gap-4.5">
                <span className="relative flex-[0_0_96px] h-24">
                  <img className="relative block w-24 h-24 rounded-[50%] object-cover [border:4px_solid_#F3F5F9] box-border bg-white" src="/media/denever.jpg" alt="Denever Lumbrino" />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="disp m-0 text-[22px] leading-[1.15] text-navy-2">
                    Denever Lumbrino
                  </h3>
                  <span className="text-[14px] font-semibold text-brand-red">
                    General Manager
                  </span>
                </div>
              </div>
              <p className="m-0 pt-4.5 [border-top:1px_solid_#EEF0F4] text-[15px] leading-[1.6] text-[#4A5368]">
                Runs day-to-day operations and oversees every AGD3 project.
              </p>
            </article>
            <article className="lcard rv bg-[#F8F9FC] text-[#4A5368] [border:1.5px_dashed_#C3CBDA] rounded-[24px] p-7 flex flex-col gap-5">
              <div className="flex justify-between items-center">
                <span className="text-[13px] font-bold text-[#6B7385]">
                  Projects
                </span>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9AA3B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 11l9-7 9 7M5 10v10h14V10" />
                </svg>
              </div>
              <div className="lwho flex items-center gap-4.5">
                <span className="flex-[0_0_96px] h-24 rounded-[50%] bg-line flex items-center justify-center">
                  <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="#AEB8CF">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
                  </svg>
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="disp m-0 text-[22px] leading-[1.15] text-[#4A5368]">
                    Project Manager
                  </h3>
                  <span className="text-[14px] font-semibold text-[#6B7385]">
                    To be announced
                  </span>
                </div>
              </div>
              <p className="m-0 pt-4.5 [border-top:1px_dashed_#D3D9E5] text-[15px] leading-[1.6] text-[#6B7385]">
                Will lead on-site planning, construction and turnover of our communities.
              </p>
            </article>
          </div>
          <span className="lconn left-[calc((100%_-_96px)_/_3)]" aria-hidden="true">
            <span className="drawx [animation-delay:.4s]" />
            <svg width="26" height="26" viewBox="0 0 26 26">
              <circle cx="13" cy="13" r="12" fill="#F4B63F" />
              <path d="M10 8l5 5-5 5" fill="none" stroke="#0A1433" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {" "}
          <span className="lconn left-[calc((100%_-_96px)_*_2_/_3_+_48px)]" aria-hidden="true">
            <span className="drawx [animation-delay:.7s]" />
            <svg width="26" height="26" viewBox="0 0 26 26">
              <circle cx="13" cy="13" r="12" fill="#F4B63F" />
              <path d="M10 8l5 5-5 5" fill="none" stroke="#0A1433" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
