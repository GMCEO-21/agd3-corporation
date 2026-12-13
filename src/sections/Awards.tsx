import { AWARDS, AWARD_EVENT, AWARD_PHOTOS } from '../data/awards';
import { Eyebrow, Medal } from '../components/icons';

export default function Awards() {
  return (
    <section className="bg-white" id="awards" aria-label="Awards and recognition">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(56px,6vw,80px)] px-6 flex flex-col gap-12">
        <div className="rv flex flex-wrap justify-between items-end gap-6">
          <div className="flex flex-col gap-4">
            <Eyebrow>Awards &amp; recognition</Eyebrow>
            <h2 className="h2 text-navy-2">
              Recognized for <span className="text-brand-red">business excellence</span>
            </h2>
          </div>
          <p className="m-0 max-w-[440px] text-[16px] leading-[1.7] text-[#4A5368]">
            In 2023, AGD3 Corporation and our Chairman, President &amp; CEO were both honored at the {AWARD_EVENT.name} in Manila.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-5 items-stretch">
          <figure className="rv relative m-0 rounded-[24px] overflow-hidden bg-navy-2 min-h-80">
            <img className="absolute inset-0 w-full h-full object-cover block" src={AWARD_EVENT.photo} alt={AWARD_EVENT.photoAlt} loading="lazy" />
            <figcaption className="absolute left-4 right-4 bottom-4 flex flex-wrap gap-2">
              <span className="text-[13px] font-bold text-navy bg-gold py-[7px] px-3 rounded-full">{AWARD_EVENT.date}</span>
              <span className="text-[13px] font-bold text-white bg-[rgba(10,20,51,.8)] py-[7px] px-3 rounded-full">{AWARD_EVENT.venue}</span>
            </figcaption>
          </figure>

          <div className="flex flex-col gap-5 justify-center">
            {AWARDS.map((a) => (
              <article
                key={a.title}
                className={`rv rounded-[24px] p-5 flex gap-5 items-center ${a.featured ? 'bg-navy-2 text-white' : 'bg-white text-navy [border:1px_solid_#E4E7EE]'}`}
              >
                <div className="flex-[0_0_clamp(96px,22%,132px)] aspect-[4/5] rounded-[16px] overflow-hidden bg-line">
                  <img className="w-full h-full object-cover block" src={a.image} alt={a.alt} loading="lazy" />
                </div>
                <div className="flex flex-col gap-2 min-w-0">
                  <span className={`flex items-center gap-2 text-[13px] font-bold ${a.featured ? 'text-gold' : 'text-[#8A5D00]'}`}>
                    <Medal />
                    {a.category}
                  </span>
                  <h3 className="disp m-0 text-[clamp(19px,1.8vw,22px)] leading-[1.2]">{a.title}</h3>
                  <span className="text-[14px] leading-[1.5] opacity-[.8]">{a.recipient}</span>
                </div>
              </article>
            ))}
            <p className="m-0 text-[13px] leading-[1.6] text-[#6B7385]">Conferred by the {AWARD_EVENT.conferredBy}.</p>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
          {AWARD_PHOTOS.map((p) => (
            <figure key={p.src} className="rv m-0 rounded-[24px] overflow-hidden bg-navy-2 aspect-[2/1]">
              <img className="w-full h-full object-cover block" style={p.position ? { objectPosition: p.position } : undefined} src={p.src} alt={p.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
