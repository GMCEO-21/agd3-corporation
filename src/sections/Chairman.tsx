import { Link } from '../lib/router';
import { ArrowRight } from '../components/icons';

/** Chairman's message. `short` (homepage) shows the main quote and links to the full message on /about. */
export default function Chairman({ short = false }: { short?: boolean }) {
  return (
    <section className="bg-white" id="chairman">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(56px,6vw,80px)] px-6 flex flex-wrap items-center gap-y-12 gap-x-18">
        <div className="rv flex-[0_1_400px] min-w-0 my-0 mx-auto flex flex-col items-center gap-5.5">
          <div className="relative w-[min(340px,78vw)] aspect-[1]">
            <svg className="absolute -inset-10 w-[calc(100%_+_80px)] h-[calc(100%_+_80px)] overflow-visible" aria-hidden="true" viewBox="0 0 340 340">
              <g className="beam origin-[170px_170px] [animation-duration:12s]">
                <polygon points="170,170 420,40 420,120" fill="#F4B63F" opacity=".12" />
                <polygon points="170,170 -80,240 -80,300" fill="#F4B63F" opacity=".1" />
              </g>
            </svg>
            <span className="absolute -inset-3.5 rounded-[50%] [border:1.5px_dashed_rgba(244,182,63,.7)]" aria-hidden="true" />
            {" "}
            <img className="relative block w-full h-full rounded-[50%] object-cover [border:8px_solid_#F4B63F] box-border bg-white shadow-[0_30px_60px_rgba(10,20,51,.2)]" src="/media/ali-dan.jpg" alt="Ali Dan G. Dumalahay, Chairman, President and CEO" />
          </div>
          <div className="text-center flex flex-col gap-1">
            <strong className="disp text-[24px] text-navy-2">
              Ali Dan G. Dumalahay
            </strong>
            <span className="text-[14px] font-semibold text-brand-red">
              Chairman, President & CEO
            </span>
          </div>
        </div>
        <div className="rv flex-[1_1_520px] min-w-0 flex flex-col gap-5">
          <p className="eb text-brand-red">
            <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
              <path d="M1 13 11 2l10 11" fill="none" stroke="#C8202F" strokeWidth="2.6" />
            </svg>
            Message from our Chairman
          </p>
          <svg aria-hidden="true" width="52" height="40" viewBox="0 0 36 28">
            <path d="M0 28V16C0 7 5 1 14 0v6c-4 1-6 4-6 9h6v13H0zm20 0V16c0-9 5-15 14-16v6c-4 1-6 4-6 9h6v13H20z" fill="#F4B63F" />
          </svg>
          <div className="rv flex flex-col gap-4.5 max-w-[700px]">
            <p className="disp m-0 text-[clamp(19px,1.9vw,24px)] leading-[1.4] font-semibold text-navy-2">
              A home is where a Filipino family’s future begins. That belief is why we founded AGD3 in 2014, and it is why we keep building in Bukidnon and Cagayan de Oro today.
            </p>
            {!short && (
              <>
                <p className="m-0 text-[16px] leading-[1.75] text-[#4A5368]">
                  Our name carries our family, so every home we build carries our word. To the families who trust us, we commit to honest dealings, quality you can see, and a community you will be proud to raise your children in.
                </p>
                <p className="m-0 text-[16px] leading-[1.75] text-[#4A5368]">
                  We aim to be the{" "}
                  <strong className="text-brand-red">
                    Beacon in real estate development
                  </strong>
                  : a steady light guiding more Filipino families home.
                </p>
              </>
            )}
          </div>
          {short && (
            <Link className="self-start inline-flex items-center gap-2 text-[15px] font-bold text-brand-red" to="/about#chairman">
              Read his full message
              <ArrowRight color="#C8202F" />
            </Link>
          )}
          <div className="flex flex-wrap items-center gap-3.5 pt-4.5 mt-1.5 [border-top:1px_solid_#EEF0F4]">
            <span className="text-[13px] font-bold text-[#6B7385]">
              His vision for AGD3
            </span>
            {" "}
            <span className="disp text-[24px] font-extrabold text-navy-2">
              “Pabahay para sa{" "}
              <span className="text-brand-red">
                Pilipino.
              </span>
              ”
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
