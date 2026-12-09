export default function About() {
  return (
    <section className="bg-white" id="about">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(80px,9vw,120px)] px-6 flex flex-col gap-12">
        <div className="flex flex-wrap gap-y-12 gap-x-16 items-center">
          <div className="rv flex-[1_1_400px] min-w-0 relative h-115">
            <div className="absolute left-0 bottom-0 w-[38%] h-[46%] bg-gold [clip-path:polygon(50%_0,100%_32%,100%_100%,0_100%,0_32%)]" />
            <div className="absolute right-0 top-0 w-[82%] h-full [clip-path:polygon(50%_0,100%_26%,100%_100%,0_100%,0_26%)] bg-navy-2">
              <img className="w-full h-full object-cover mix-blend-luminosity opacity-[.95]" src="/media/construction.jpg" alt="AGD3 construction team on site" />
            </div>
          </div>
          <div className="rv flex-[1_1_460px] min-w-0 flex flex-col gap-4">
            <p className="eb text-brand-red">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#C8202F" strokeWidth="2.6" />
              </svg>
              About AGD3 · Since 2014
            </p>
            <h2 className="h2 text-navy-2">
              Named after a family. Built for yours.
            </h2>
            <p className="mt-2 mb-0 mx-0 text-[17px] leading-[1.7] text-[#4A5368]">
              AGD3 was founded on November 14, 2014 by Col. Roberto P. Dumalahay and Mrs. Cristita G. Dumalahay and named after their three children: Ali Dan, Ade Gin and Ada Mae. What began as a family corporation in Malaybalay now develops 15 hectares across Bukidnon and Cagayan de Oro.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-5">
          <div className="rv relative overflow-hidden flex-[1_1_420px] min-w-0 bg-navy-2 text-white rounded-[32px] p-[clamp(32px,4vw,48px)] flex flex-col gap-4 min-h-[300px] justify-between">
            <svg className="absolute inset-0 w-full h-full" aria-hidden="true" viewBox="0 0 600 320" preserveAspectRatio="xMinYMin slice">
              <g fill="#F4B63F">
                <polygon points="0,0 700,120 700,200" opacity=".08" />
                <polygon points="0,0 700,260 700,320" opacity=".06" />
              </g>
              <circle cx="0" cy="0" r="40" fill="#FFE4A3" opacity=".25" />
            </svg>
            <p className="eb relative text-gold">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="2.6" />
              </svg>
              Our vision
            </p>
            <div className="relative flex flex-col gap-3">
              <p className="disp m-0 text-[clamp(40px,5vw,64px)] leading-[1] font-extrabold">
                “Pabahay para sa{" "}
                <span className="text-gold">
                  Pilipino.
                </span>
                ”
              </p>
              <p className="m-0 text-[16px] text-[#C8D0E3]">
                Homes for every Filipino.
              </p>
            </div>
          </div>
          <div className="rv flex-[1_1_460px] min-w-0 bg-mist rounded-[32px] p-[clamp(32px,4vw,48px)] flex flex-col gap-6">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <p className="eb text-brand-red">
                <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                  <path d="M1 13 11 2l10 11" fill="none" stroke="#C8202F" strokeWidth="2.6" />
                </svg>
                Our mission
              </p>
              <span className="disp text-[24px] font-extrabold text-navy-2">
                “We build Homes”
              </span>
            </div>
            <ol className="m-0 p-0 list-none flex flex-col gap-3.5">
              <li className="flex gap-4 items-center text-[16px] leading-[1.6] text-navy">
                <span className="disp flex-[0_0_40px] h-10 rounded-[14px] bg-white [border:1px_solid_#E4E7EE] flex items-center justify-center font-extrabold text-brand-red">
                  1
                </span>
                <span>
                  To provide housing for the Filipino people.
                </span>
              </li>
              <li className="flex gap-4 items-center text-[16px] leading-[1.6] text-navy">
                <span className="disp flex-[0_0_40px] h-10 rounded-[14px] bg-white [border:1px_solid_#E4E7EE] flex items-center justify-center font-extrabold text-brand-red">
                  2
                </span>
                <span>
                  To constantly innovate for a bright future while living out our core values.
                </span>
              </li>
              <li className="flex gap-4 items-center text-[16px] leading-[1.6] text-navy">
                <span className="disp flex-[0_0_40px] h-10 rounded-[14px] bg-white [border:1px_solid_#E4E7EE] flex items-center justify-center font-extrabold text-brand-red">
                  3
                </span>
                <span>
                  To purposefully develop our skills and competencies for the benefit and satisfaction of our clients.
                </span>
              </li>
              <li className="flex gap-4 items-center text-[16px] leading-[1.6] text-navy">
                <span className="disp flex-[0_0_40px] h-10 rounded-[14px] bg-white [border:1px_solid_#E4E7EE] flex items-center justify-center font-extrabold text-brand-red">
                  4
                </span>
                <span>
                  To be an exemplary Filipino corporate citizen.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
