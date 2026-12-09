import { useEffect, useRef } from 'react';
import type { Tour } from '../data/tours';

interface Props {
  tour: Tour;
  open: boolean;
  onClose: () => void;
}

export default function TourModal({ tour, open, onClose }: Props) {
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
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      v?.pause();
      last?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal fixed inset-0 z-[80] flex items-center justify-center p-6" role="dialog" aria-modal="true" aria-label={`${tour.name} video tour`}>
      <div className="absolute inset-0 bg-[rgba(5,10,28,.9)] [-webkit-backdrop-filter:blur(8px)] [backdrop-filter:blur(8px)]" onClick={onClose} />
      <div className="mbox relative h-[min(86vh,860px)] aspect-[9/16] max-w-full">
        <video ref={video} className="w-full h-full object-contain rounded-[24px] bg-black block" src={tour.full} poster={tour.fullPoster} controls playsInline />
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
    </div>
  );
}
