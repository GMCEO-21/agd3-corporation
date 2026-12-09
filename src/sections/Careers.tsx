import { JOBS } from '../data/careers';
import { SITE } from '../data/site';

export default function Careers() {
  return (
    <section className="relative bg-navy text-white overflow-hidden" id="careers">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(80px,9vw,120px)] px-6">
        <div className="cgrid grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-14 items-start">
          <div className="rv flex flex-col gap-5">
            <p className="eb text-gold">
              <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
                <path d="M1 13 11 2l10 11" fill="none" stroke="#F4B63F" strokeWidth="2.6" />
              </svg>
              Careers
            </p>
            <h2 className="h2 text-white">
              Build homes with us
            </h2>
            <p className="m-0 text-[18px] leading-[1.7] text-[#C8D0E3] max-w-[480px]">
              We are actively looking for hardworking individuals to join our team.
            </p>
            <div className="flex gap-3.5 items-start py-5 px-5.5 rounded-[18px] bg-gold text-navy max-w-[480px]">
              <svg className="flex-[0_0_auto]" aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0A1433" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10 12 5 2 10l10 5 10-5z" />
                <path d="M6 12v5c3 2 9 2 12 0v-5" />
              </svg>
              <span className="flex flex-col gap-1">
                <strong className="text-[17px]">
                  We accept on-the-job trainees
                </strong>
                <span className="text-[14px] leading-[1.55]">
                  Students and schools looking for an OJT placement can message or call our office.
                </span>
              </span>
            </div>
            <p className="m-0 text-[15px] leading-[1.7] text-[#C8D0E3]">
              Send your resume to{" "}
              <a className="text-gold font-bold" href={`mailto:${SITE.email}?subject=Job%20application`}>
                {SITE.email}
              </a>
              {" "}or call{" "}
              <a className="text-gold font-bold" href={SITE.phoneHref}>
                {SITE.phone}
              </a>
              .
            </p>
          </div>
          <div className="rv flex flex-col gap-3">
            <span className="text-[12px] font-extrabold tracking-[.14em] uppercase text-[#C8D0E3]">
              Open positions · tap to see details
            </span>
            {JOBS.map((job) => (
              <details key={job.title} className="job">
                <summary>
                  <span className="flex flex-col gap-1">
                    <span className="disp text-[19px] font-bold">{job.title}</span>
                    <span className="text-[13px] font-semibold text-gold">{job.status}</span>
                  </span>
                  <span className="jchev" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A1433" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <div className="jbody">
                  <p className="m-0 text-[15px] leading-[1.6] text-[#E4E8F2]">{job.summary}</p>
                  <div>
                    <strong className="jh">What you'll do</strong>
                    <ul>
                      {job.duties.map((x) => (
                        <li key={x} className="flex gap-2.5">
                          <span className="flex-[0_0_7px] h-[7px] mt-2 rounded-[50%] bg-gold" aria-hidden="true" />
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong className="jh">What we're looking for</strong>
                    <ul>
                      {job.qualifications.map((x) => (
                        <li key={x} className="flex gap-2.5">
                          <span className="flex-[0_0_7px] h-[7px] mt-2 rounded-[50%] bg-gold" aria-hidden="true" />
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    className="cta self-start inline-flex items-center gap-2 bg-gold text-navy font-bold text-[15px] py-3 px-5.5 rounded-full"
                    href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Application - ${job.title}`)}`}
                  >
                    Apply for this role
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0A1433" strokeWidth="2.6">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
