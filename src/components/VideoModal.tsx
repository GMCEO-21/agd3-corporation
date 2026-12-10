import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface Props {
  open: boolean;
  onClose: () => void;
  src: string;
  poster?: string;
  label: string;
  /** Optional link shown under the video (e.g. the full video on Facebook) */
  linkUrl?: string;
  linkLabel?: string;
}

/** Full-screen popup for a vertical (9:16) video. Rendered into <body> so it stays fixed on iOS. */
export default function VideoModal({ open, onClose, src, poster, label, linkUrl, linkLabel }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const last = document.activeElement as HTMLElement | null;
    const v = video.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      v?.pause();
      last?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="modal fixed inset-0 z-[80] flex items-center justify-center p-6" role="dialog" aria-modal="true" aria-label={label}>
      <div className="absolute inset-0 bg-[rgba(5,10,28,.9)] [-webkit-backdrop-filter:blur(8px)] [backdrop-filter:blur(8px)]" onClick={onClose} />
      <div className="mbox relative flex flex-col items-center gap-4 max-w-full">
        <div className="relative h-[min(78vh,780px)] aspect-[9/16] max-w-full">
          <video ref={video} className="w-full h-full object-contain rounded-[24px] bg-black block" src={src} poster={poster} controls playsInline />
          <button
            ref={closeBtn}
            className="absolute -top-3.5 -right-3.5 w-11 h-11 rounded-[50%] [border:0] bg-white cursor-pointer flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,.4)]"
            type="button"
            onClick={onClose}
            aria-label="Close video"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A1433" strokeWidth="2.6" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {linkUrl && (
          <a
            className="relative inline-flex items-center gap-2 text-white font-bold text-[14px] py-2.5 px-4.5 rounded-full bg-[rgba(255,255,255,.12)] [border:1px_solid_rgba(255,255,255,.25)]"
            href={linkUrl}
            target="_blank"
            rel="noopener"
          >
            {linkLabel ?? 'Watch the full video'}
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F4B63F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        )}
      </div>
    </div>,
    document.body,
  );
}
