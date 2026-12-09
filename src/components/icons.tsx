// Small inline SVG icons reused across sections.
type P = { size?: number; color?: string; width?: number; className?: string };

export function ArrowRight({ size = 15, color = '#0A1433', width = 2.6, className = 'ar' }: P) {
  return (
    <svg className={className} aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
