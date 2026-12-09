import { useState, type FormEvent } from 'react';
import { SITE } from '../data/site';
import { submitInquiry } from '../lib/inquiry';

const INTERESTS = [
  'San Antonio Homes — Cagayan de Oro',
  'Dumalahay Subdivision — Malaybalay',
  'Land development / partnership',
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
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

  return (
    <section className="bg-white" id="contact">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(80px,9vw,120px)] px-6">
        <div className="relative bg-navy-2 text-white rounded-[32px] overflow-hidden p-[clamp(32px,5vw,64px)] flex flex-wrap gap-y-12 gap-x-16">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" viewBox="0 0 1240 640" preserveAspectRatio="xMinYMax slice">
            <g fill="#F4B63F">
              <polygon points="0,640 900,0 1100,0" opacity=".05" />
              <polygon points="0,640 1240,120 1240,260" opacity=".04" />
            </g>
          </svg>
          <div className="relative flex-[1_1_380px] min-w-0 flex flex-col gap-4">
            <p className="eb text-gold">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="2.6" />
              </svg>
              Contact
            </p>
            <h2 className="h2">
              Let's find your{" "}
              <span className="text-gold">
                next home.
              </span>
            </h2>
            <p className="mt-2 mb-0 mx-0 max-w-[440px] text-[17px] leading-[1.7] text-[#C8D0E3]">
              Send us a message, visit our main office in Malaybalay, or drop by our project site in Cagayan de Oro. Our team will help you find the right home.
            </p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 text-[15px] leading-[1.6] pt-4">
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
          <form
            name="inquiry"
            onSubmit={onSubmit}
            className="relative flex-[1_1_440px] min-w-0 bg-white text-navy rounded-[24px] p-7 flex flex-col gap-4"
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
            <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4">
              <label className="fl2">
                Full name
                <input name="name" type="text" placeholder="Juan Dela Cruz" autoComplete="name" required />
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
        </div>
      </div>
    </section>
  );
}
