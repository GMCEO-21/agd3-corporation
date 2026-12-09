import { UPDATES } from '../data/updates';

// To post news, edit src/data/updates.ts
export default function Updates() {
  return (
    <section className="bg-mist" id="updates">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(80px,9vw,120px)] px-6 flex flex-col gap-12">
        <div className="rv flex flex-wrap justify-between items-end gap-6">
          <div className="flex flex-col gap-4">
            <p className="eb text-brand-red">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#C8202F" strokeWidth="2.6" />
              </svg>
              Updates
            </p>
            <h2 className="h2 text-navy-2">
              News from AGD3
            </h2>
          </div>
          <p className="m-0 max-w-[440px] text-[17px] leading-[1.7] text-[#4A5368]">
            Milestones, turnovers and community work from our team, updated from time to time.
          </p>
        </div>
        <div className="ugrid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {UPDATES.map((u) => (
            <article key={u.title} className="card upd rounded-[24px] bg-white overflow-hidden flex flex-col shadow-[0_1px_0_rgba(10,20,51,.04)]">
              <div className="aspect-[16/9] overflow-hidden bg-navy-2">
                <img className="w-full h-full object-cover block" src={u.image} alt={u.alt} loading="lazy" />
              </div>
              <div className="pt-6 pb-7 px-7 flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-[11px] font-extrabold tracking-[.1em] uppercase py-[5px] px-2.5 rounded-full bg-[#FDECEE] text-brand-red">{u.tag}</span>
                  {u.date && <span className="text-[13px] font-semibold text-[#6B7385]">{u.date}</span>}
                </div>
                <h3 className="disp m-0 text-[22px] leading-[1.2] text-navy-2">{u.title}</h3>
                <p className="m-0 text-[15px] leading-[1.65] text-[#4A5368]">{u.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
