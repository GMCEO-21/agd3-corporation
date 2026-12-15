import { useState, type FormEvent } from 'react';
import { FAQS } from '../data/faqs';
import { Eyebrow } from '../components/icons';
import { SITE } from '../data/site';
import { submitInquiry } from '../lib/inquiry';

const INTERESTS = [
  'San Antonio Homes — Cagayan de Oro',
  'Dumalahay Subdivision — Malaybalay',
  'Land development / partnership',
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** /contact: the inquiry form (left) and FAQs (right), side by side; stacked on phones with the form first. */
export default function ContactFaqs() {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? '');
    setStatus('sending');
    try {
      await submitInquiry({
        name: get('name'),
        email: get('email'),
        mobile: get('mobile'),
        interest: get('interest'),
        message: get('message'),
        consent: f.get('consent') ? 'Yes' : 'No',
        'bot-field': get('bot-field'),
      });
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const [open, setOpen] = useState(0);

  return (
    <section className="bg-mist" id="contact">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(48px,5vw,64px)] px-6 flex flex-wrap gap-10 items-start">
        <div id="inquire" className="rv relative flex-[1_1_460px] min-w-0 bg-navy-2 text-white rounded-[32px] overflow-hidden p-[clamp(24px,3.5vw,40px)] flex flex-col gap-4.5">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" viewBox="0 0 1240 640" preserveAspectRatio="xMinYMax slice">
            <g fill="#F4B63F">
              <polygon points="0,640 900,0 1100,0" opacity=".05" />
              <polygon points="0,640 1240,120 1240,260" opacity=".04" />
            </g>
          </svg>
          <div className="relative flex flex-col gap-3">
            <Eyebrow color="#F4B63F">Inquire now</Eyebrow>
            <h2 className="disp m-0 text-[clamp(26px,3vw,34px)] leading-[1.15]">Send us a message</h2>
            <p className="m-0 text-[16px] leading-[1.65] text-[#C8D0E3]">Our team will get back to you about available homes and lots.</p>
          </div>
          <form
            name="inquiry"
            onSubmit={onSubmit}
            className="relative bg-white text-navy rounded-[24px] p-7 flex flex-col gap-4"
          >
            {status === 'sent' && (
              <div className="fade bg-[#E7F4EC] text-[#1E6B3A] py-3.5 px-4 rounded-[14px] font-semibold [animation-duration:.5s]" role="status">
                Salamat! Our team will contact you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="fade bg-[#FDECEE] text-brand-red py-3.5 px-4 rounded-[14px] font-semibold [animation-duration:.5s]" role="alert">
                Sorry, your message didn't go through. Please call us at{' '}
                <a className="underline" href={SITE.phoneHref}>
                  {SITE.phone}
                </a>{' '}
                or email{' '}
                <a className="underline" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                .
              </div>
            )}
            {/* Honeypot for spam bots: hidden from people */}
            <p className="hidden" aria-hidden="true">
              <label>
                Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <label className="fl2">
              Full name
              <input name="name" type="text" placeholder="Juan Dela Cruz" autoComplete="name" required />
            </label>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
              {/* name="email" makes it the Reply-To on Netlify's notification email */}
              <label className="fl2">
                Email
                <input name="email" type="email" placeholder="juan@email.com" autoComplete="email" required />
              </label>
              <label className="fl2">
                Mobile number
                <input name="mobile" type="tel" placeholder="09XX XXX XXXX" autoComplete="tel" inputMode="tel" required />
              </label>
            </div>
            <label className="fl2">
              Interested in
              <select name="interest">
                {INTERESTS.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label className="fl2">
              Message
              <textarea name="message" rows={3} placeholder="Tell us which community or house model you are interested in" />
            </label>
            <label className="flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#4A5368] cursor-pointer">
              <input className="mt-[3px] w-4 h-4 flex-[0_0_auto] accent-brand-red" type="checkbox" name="consent" required />
              <span>
                I agree that AGD3 Corporation may use the details above to respond to my inquiry, in line with the Data
                Privacy Act of 2012.
              </span>
            </label>
            <button
              className="cta flex items-center justify-center gap-2.5 bg-brand-red text-white [border:0] rounded-full py-4 px-7 font-inherit text-[16px] font-bold cursor-pointer disabled:opacity-[.7] disabled:cursor-wait"
              type="submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send inquiry'}
              <svg className="ar" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
          <div className="relative">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 text-[14px] leading-[1.6] pt-2">
              <div>
                <strong className="text-gold">
                  Main office
                </strong>
                <br />
                Purok-2, Brgy. Casisang, Malaybalay City, Bukidnon
              </div>
              <div>
                <strong className="text-gold">
                  Project site
                </strong>
                <br />
                San Antonio Homes, Balubal, Cagayan de Oro City
              </div>
              <div>
                <strong className="text-gold">
                  Phone
                </strong>
                <br />
                <a className="text-white underline" href={SITE.phoneHref}>
                  {SITE.phone}
                </a>
              </div>
              <div>
                <strong className="text-gold">
                  Email
                </strong>
                <br />
                <a className="text-white underline" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div id="faqs" className="flex-[1_1_460px] min-w-0 flex flex-col gap-5">
          <div className="rv flex flex-col gap-3">
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="disp m-0 text-[clamp(26px,3vw,34px)] leading-[1.15] text-navy-2">
              Questions homebuyers <span className="text-brand-red">often ask</span>
            </h2>
            <p className="m-0 text-[16px] leading-[1.65] text-[#4A5368]">Can&rsquo;t find your answer? Send it through the form and our team will reply.</p>
          </div>
        <div className="flex flex-col gap-3">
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
      </div>
    </section>
  );
}
