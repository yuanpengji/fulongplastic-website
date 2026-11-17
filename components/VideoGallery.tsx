"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/content";
import { videoCategories, videoCopy, type SiteVideo, type VideoCategory } from "@/lib/videos";

const pageSize = 9;
const categories = Object.keys(videoCategories) as VideoCategory[];

function VideoPlayer({ video, locale, onClose }: { video: SiteVideo; locale: Locale; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [failed, setFailed] = useState(false);
  const copy = videoCopy[locale];

  useEffect(() => {
    const modal = dialog.current;
    const media = player.current;
    if (!modal || !media) return;

    if (!modal.open) modal.showModal();
    void media.play().catch(() => {
      // Browser autoplay policies can require the user to press Play.
    });

    return () => media.pause();
  }, []);

  function close() {
    player.current?.pause();
    dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className={`m-auto max-h-[92dvh] w-[calc(100%_-_2rem)] overflow-y-auto rounded-lg border border-line bg-panel p-0 text-slate-100 backdrop:bg-black/80 ${video.orientation === "portrait" ? "max-w-lg" : "max-w-4xl"}`}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      onCancel={() => player.current?.pause()}
      onClose={onClose}
    >
      <div className="grid gap-3 p-4">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="break-words text-lg font-semibold">{video[locale].title}</h2>
          <button type="button" aria-label={copy.close} title={copy.close} onClick={close} className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line text-xl hover:bg-white/10">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <video ref={player} src={video.videoPath} controls playsInline preload="metadata" aria-labelledby={titleId} onError={() => setFailed(true)} className="mx-auto block max-h-[65dvh] w-full bg-black object-contain">
          {copy.unsupported}
        </video>
        {failed ? <p role="status" className="text-sm text-slate-200">{copy.playbackError}</p> : null}
        <p id={descriptionId} className="text-sm leading-6 text-steel">{video[locale].description}</p>
      </div>
    </dialog>
  );
}

export function VideoGallery({ videos, locale, filterable = false }: { videos: SiteVideo[]; locale: Locale; filterable?: boolean }) {
  const [category, setCategory] = useState<VideoCategory | "all">("all");
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [selected, setSelected] = useState<SiteVideo | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const copy = videoCopy[locale];
  const CardTitle = filterable ? "h2" : "h3";
  const filtered = category === "all" ? videos : videos.filter((video) => video.category === category);
  const visible = filtered.slice(0, visibleCount);
  const dateFormat = new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC"
  });

  function closePlayer() {
    setSelected(null);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <div className="space-y-6">
      {filterable ? (
        <div role="group" aria-label={copy.filter} className="flex flex-wrap gap-2">
          {(["all", ...categories] as const).map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              className={`btn ${category === item ? "btn-primary" : ""}`}
              onClick={() => { setCategory(item); setVisibleCount(pageSize); }}
            >
              {item === "all" ? copy.all : videoCategories[item][locale]}
            </button>
          ))}
        </div>
      ) : null}

      {visible.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((video) => (
            <article key={video.id} className="panel min-w-0 overflow-hidden">
              <button
                type="button"
                aria-label={`${copy.play}: ${video[locale].title}`}
                aria-haspopup="dialog"
                onClick={(event) => { trigger.current = event.currentTarget; setSelected(video); }}
                className="group relative block aspect-video w-full bg-black focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
              >
                <Image src={video.coverPath} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-white/50 bg-black/70 text-white transition-colors group-hover:bg-black">
                    <span className="ml-0.5 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
                  </span>
                </span>
                {video.duration ? <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs text-white">{video.duration}</span> : null}
              </button>
              <div className="grid gap-2 p-4">
                <CardTitle className="break-words font-semibold text-slate-100">{video[locale].title}</CardTitle>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-steel">
                  <span>{videoCategories[video.category][locale]}</span>
                  <time dateTime={video.publishedOn}>{dateFormat.format(new Date(video.publishedOn))}</time>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : <p role="status" className="panel p-5 text-sm text-steel">{videos.length ? copy.emptyCategory : copy.empty}</p>}

      {filterable && filtered.length > visible.length ? (
        <button type="button" className="btn" onClick={() => setVisibleCount((count) => count + pageSize)}>{copy.loadMore}</button>
      ) : null}
      {selected ? <VideoPlayer key={selected.id} video={selected} locale={locale} onClose={closePlayer} /> : null}
    </div>
  );
}
