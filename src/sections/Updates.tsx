import { useCallback, useState } from 'react';
import { UPDATES, type Update } from '../data/updates';
import VideoModal from '../components/VideoModal';
import { ArrowRight, Eyebrow } from '../components/icons';
import { Link } from '../lib/router';

// To post news, edit src/data/updates.ts

function Meta({ u }: { u: Update }) {
  return (
    <div className="flex items-center gap-2.5 flex-wrap">
      <span className="text-[12px] font-extrabold py-[5px] px-2.5 rounded-full bg-[#FDECEE] text-brand-red">{u.tag}</span>
      {u.date && <span className="text-[13px] font-semibold text-[#6B7385]">{u.date}</span>}
    </div>
  );
}

function PlayBadge({ duration }: { duration: string }) {
  return (
    <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <span className="playb relative w-18 h-18 rounded-[50%] bg-gold flex items-center justify-center shadow-[0_14px_34px_rgba(10,20,51,.35)]">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#0A1433">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
      <span className="absolute left-4 bottom-4 flex items-center gap-2 text-[13px] font-bold text-white py-1.5 px-3 rounded-full bg-[rgba(10,20,51,.75)]">
        Watch highlights · {duration}
      </span>
    </span>
  );
}

function WideUpdate({ u, flip = false }: { u: Update; flip?: boolean }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <article className="card upd rounded-[24px] bg-white overflow-hidden grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] shadow-[0_1px_0_rgba(10,20,51,.04)]">
      {u.video ? (
        <button
          className={`reset relative block cursor-pointer focus-visible:[outline:3px_solid_#F4B63F] aspect-[16/9] overflow-hidden bg-navy-2${flip ? ' min-[901px]:order-2' : ''}`}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Play the highlights video: ${u.title}`}
        >
          <img className="w-full h-full object-cover block" src={u.image} alt={u.alt} loading="lazy" />
          <PlayBadge duration={u.video.duration} />
        </button>
      ) : (
        <div className={`aspect-[16/9] overflow-hidden bg-navy-2${flip ? ' min-[901px]:order-2' : ''}`}>
          <img className="w-full h-full object-cover block" src={u.image} alt={u.alt} loading="lazy" />
        </div>
      )}
      <div className="py-8 px-[clamp(24px,3vw,40px)] flex flex-col justify-center gap-3">
        <Meta u={u} />
        <h3 className="disp m-0 text-[clamp(21px,2vw,26px)] leading-[1.2] text-navy-2">{u.title}</h3>
        <p className="m-0 text-[16px] leading-[1.7] text-[#4A5368]">{u.text}</p>
        {u.video && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              className="cta inline-flex items-center gap-2 bg-navy-2 text-white [border:0] rounded-full py-3 px-5.5 font-inherit text-[15px] font-bold cursor-pointer"
              type="button"
              onClick={() => setOpen(true)}
            >
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="#F4B63F">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
              Watch highlights
            </button>
            {u.video.fullUrl && (
              <a className="inline-flex items-center gap-2 text-[15px] font-bold text-navy-2 underline [text-underline-offset:3px] hover:text-brand-red" href={u.video.fullUrl} target="_blank" rel="noopener">
                {u.video.fullLabel ?? 'Watch the full video'}
              </a>
            )}
          </div>
        )}
      </div>
      {u.video && (
        <VideoModal
          open={open}
          onClose={close}
          src={u.video.src}
          poster={u.video.poster}
          label={`${u.title}, highlights video`}
          linkUrl={u.video.fullUrl}
          linkLabel={u.video.fullLabel}
        />
      )}
    </article>
  );
}

/**
 * Updates / news.
 * - "home": only the newest update, with a "See all news" link.
 * - "page" (/news): every update, without the section heading (the page header has it).
 */
export default function Updates({ variant = 'page' }: { variant?: 'home' | 'page' }) {
  const items = variant === 'home' ? UPDATES.slice(0, 1) : UPDATES;
  // Updates with a video get a wide card. The rest go in a grid; a single
  // leftover update also gets a wide card so it isn't stretched across the row.
  const withVideo = items.filter((u) => u.video);
  const rest = items.filter((u) => !u.video);
  const wide = rest.length === 1 ? [...withVideo, ...rest] : withVideo;
  const grid = rest.length === 1 ? [] : rest;

  return (
    <section className="bg-mist" id="updates">
      <div className="max-w-[1240px] my-0 mx-auto py-[clamp(56px,6vw,80px)] px-6 flex flex-col gap-12">
        {variant === 'page' && <h2 className="sr">All news</h2>}
        {variant === 'home' && (
          <div className="rv flex flex-wrap justify-between items-end gap-6">
            <div className="flex flex-col gap-4">
              <Eyebrow>Updates</Eyebrow>
              <h2 className="h2 text-navy-2">News from AGD3</h2>
            </div>
            <div className="flex flex-col items-start gap-3.5 max-w-[440px]">
              <p className="m-0 text-[16px] leading-[1.7] text-[#4A5368]">
                Milestones, turnovers and community work from our team, updated from time to time.
              </p>
              <Link className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-red" to="/news">
                See all news
                <ArrowRight color="#C8202F" />
              </Link>
            </div>
          </div>
        )}
        <div className="flex flex-col gap-5">
          {wide.map((u, i) => (
            <WideUpdate key={u.title} u={u} flip={i % 2 === 1} />
          ))}
          {grid.length > 0 && (
          <div className="ugrid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
            {grid.map((u) => (
              <article key={u.title} className="card upd rounded-[24px] bg-white overflow-hidden flex flex-col shadow-[0_1px_0_rgba(10,20,51,.04)]">
                <div className="aspect-[16/9] overflow-hidden bg-navy-2">
                  <img className="w-full h-full object-cover block" src={u.image} alt={u.alt} loading="lazy" />
                </div>
                <div className="pt-6 pb-7 px-7 flex flex-col gap-2.5">
                  <Meta u={u} />
                  <h3 className="disp m-0 text-[22px] leading-[1.2] text-navy-2">{u.title}</h3>
                  <p className="m-0 text-[15px] leading-[1.65] text-[#4A5368]">{u.text}</p>
                </div>
              </article>
            ))}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
