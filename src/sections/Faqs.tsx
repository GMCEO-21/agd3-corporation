import { useState } from 'react';
import { FAQS } from '../data/faqs';

export default function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-mist" id="faqs">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(80px,9vw,120px)] px-6 flex flex-wrap gap-y-12 gap-x-16 items-start">
        <div className="rv flex-[1_1_320px] min-w-0 flex flex-col gap-4 sticky top-6">
          <p className="eb text-brand-red">
            <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
              <path d="M1 13 11 2l10 11" fill="none" stroke="#C8202F" strokeWidth="2.6" />
            </svg>
            FAQs
          </p>
          <h2 className="h2 text-navy-2">
            Questions homebuyers{" "}
            <span className="text-brand-red">
              often ask
            </span>
          </h2>
          <p className="mt-2 mb-0 mx-0 max-w-[420px] text-[17px] leading-[1.7] text-[#4A5368]">
            Can't find your answer? Our team is happy to help.
          </p>
          <a className="cta self-start flex items-center gap-2.5 bg-navy-2 text-white font-bold text-[15px] py-3.5 px-6 rounded-full mt-2" href="#contact">
            Ask us a question
            <svg className="ar" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <div className="flex-[2_1_560px] min-w-0 flex flex-col gap-3">
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <div
                key={f.q}
                className="rv bg-white rounded-[24px] [transition:border-color_.3s,box-shadow_.3s]"
                style={{ border: `1px solid ${on ? '#F4B63F' : '#E4E7EE'}`, boxShadow: on ? '0 18px 40px rgba(10,20,51,.08)' : 'none' }}
              >
                <button className="reset box-border w-full cursor-pointer py-5.5 px-6 flex items-center gap-4" type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                  <span className="disp grow text-[18px] font-bold leading-[1.35] text-navy-2">{f.q}</span>{' '}
                  <span className="flex-[0_0_36px] h-9 rounded-[50%] flex items-center justify-center [transition:background_.3s]" style={{ background: on ? '#F4B63F' : '#F3F5F9' }}>
                    <svg
                      className="[transition:transform_.35s]"
                      style={{ transform: `rotate(${on ? 45 : 0}deg)` }}
                      aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
                      stroke={on ? '#0A1433' : '#0E1F4D'} strokeWidth="2.4"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                {on && <p className="fade m-0 pt-0 pb-6 px-6 text-[16px] leading-[1.7] text-[#4A5368] [animation-duration:.45s]">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
