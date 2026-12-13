import type { ReactNode } from 'react';
// Small inline SVG icons reused across sections.
type P = { size?: number; color?: string; width?: number; className?: string };

export function ArrowRight({ size = 15, color = '#0A1433', width = 2.6, className = 'ar' }: P) {
  return (
    <svg className={className} aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Medal({ size = 16, color = '#F4B63F', className }: P) {
  return (
    <svg className={className} aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="15" r="6" />
      <path d="M8.5 10.2 6 2h4l2 5 2-5h4l-2.5 8.2" />
      <path d="M12 12.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z" fill={color} stroke="none" />
    </svg>
  );
}

/** The roof-chevron label used above section headings */
export function Eyebrow({ children, color = '#C8202F' }: { children: ReactNode; color?: string }) {
  return (
    <p className="eb" style={{ color }}>
      <svg width="20" height="13" viewBox="0 0 22 14" aria-hidden="true">
        <path d="M1 13 11 2l10 11" fill="none" stroke={color} strokeWidth="2.6" />
      </svg>
      {children}
    </p>
  );
}
