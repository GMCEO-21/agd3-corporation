import { useEffect, useRef, useState } from 'react';

const ADVISORY_END = Date.parse('2027-01-04T00:00:00+08:00');
const DISMISSAL_KEY = 'agd3-holiday-advisory-2026-dismissed';
const DECEMBER_CLOSURE = 'December 30–31, 2026';
const JANUARY_CLOSURE = 'January 1–2, 2027';
const REOPENING = 'Monday, January 4, 2027';

let dismissedOnThisPage = false;

function hasDismissedAdvisory() {
  try {
    return dismissedOnThisPage || sessionStorage.getItem(DISMISSAL_KEY) === 'true';
  } catch {
    return dismissedOnThisPage;
  }
}

function HolidayAdvisoryDialog() {
  const [dismissed, setDismissed] = useState(hasDismissedAdvisory);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dismissed || !dialog) return;

    const pageStyle = document.documentElement.style;
    const previousOverflow = pageStyle.overflow;
    dialog.showModal();
    pageStyle.overflow = 'hidden';
    return () => {
      dialog.close();
      pageStyle.overflow = previousOverflow;
    };
  }, [dismissed]);

  function dismiss() {
    dismissedOnThisPage = true;
    try {
      sessionStorage.setItem(DISMISSAL_KEY, 'true');
    } catch {
      // Keep the dismissal in memory when session storage is unavailable.
    }
    setDismissed(true);
  }

  if (dismissed) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="holiday-advisory-title"
      aria-describedby="holiday-advisory-details"
      className="fixed inset-0 m-0 box-border h-dvh max-h-none w-full max-w-none overflow-y-auto bg-transparent px-4 py-20 text-navy [border:0] open:grid open:place-items-center backdrop:bg-[rgba(5,10,28,.76)]"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <button
        type="button"
        className="fixed top-4 right-4 z-[1] flex cursor-pointer items-center gap-1 rounded-full bg-white px-5 py-3 leading-5 font-bold text-navy [border:0] font-inherit sm:top-5 sm:right-5"
        onClick={dismiss}
      >
        Close
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      </button>
      <div className="box-border w-full max-w-[520px] rounded-[24px] bg-white px-5 py-8 text-center shadow-[0_30px_60px_rgba(5,10,28,.35)] [border-top:10px_solid_var(--color-gold)] sm:px-10 sm:py-9">
        <h2 id="holiday-advisory-title" className="m-0 text-[28px] leading-[1.15] font-extrabold sm:text-[32px]">
          Holiday Advisory
        </h2>
        <div id="holiday-advisory-details" className="mt-4 text-base leading-6">
          <p className="m-0">Our office is closed on</p>
          <p className="m-0 mt-1 text-xl leading-[1.4] font-extrabold sm:text-[22px]">
            {DECEMBER_CLOSURE}<br />{JANUARY_CLOSURE}
          </p>
          <p className="m-0 mt-4">Office resumes on <strong className="font-bold">{REOPENING}</strong>.</p>
          <p className="m-0 mt-4 font-bold text-brand-red">Happy New Year!</p>
        </div>
      </div>
    </dialog>
  );
}

export default function HolidayAdvisory() {
  if (Date.now() >= ADVISORY_END) return null;

  return (
    <>
      <p className="m-0 bg-gold px-6 py-3 text-center text-[15px] leading-[23px] font-medium text-navy">
        <strong className="font-bold">Holiday Advisory:</strong>{' '}
        Our office is closed on {DECEMBER_CLOSURE} and {JANUARY_CLOSURE}. Office resumes on {REOPENING}. Happy New Year!
      </p>
      <HolidayAdvisoryDialog />
    </>
  );
}
