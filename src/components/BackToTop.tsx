const RING = 157.1; // circumference of r=25

export default function BackToTop({ past, progress }: { past: boolean; progress: number }) {
  return (
    <a
      className="totop fixed right-6 bottom-6 z-[60] w-14.5 h-14.5"
      style={{ opacity: past ? 1 : 0, pointerEvents: past ? 'auto' : 'none', transform: past ? 'translateY(0)' : 'translateY(18px)' }}
      href="#top"
      aria-label="Back to top"
    >
      <span className="tin absolute inset-0 rounded-[50%] bg-navy-2 shadow-[0_12px_30px_rgba(10,20,51,.35)] block">
        <svg className="absolute inset-0" aria-hidden="true" viewBox="0 0 58 58" width="58" height="58">
          <circle cx="29" cy="29" r="25" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="3" />
          <circle
            cx="29" cy="29" r="25" fill="none" stroke="#F4B63F" strokeWidth="3" strokeLinecap="round"
            strokeDasharray={RING} strokeDashoffset={(RING * (1 - progress)).toFixed(1)} transform="rotate(-90 29 29)"
          />
        </svg>
        <svg className="tar absolute left-4.5 top-4.5" aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 14l8-8 8 8M12 6v13" />
        </svg>
      </span>
    </a>
  );
}
