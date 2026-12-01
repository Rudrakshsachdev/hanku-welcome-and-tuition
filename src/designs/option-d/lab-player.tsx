/** Framed lab walkthrough player. Chapter data and playback state live in ./lab-state.ts. */
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

import { display } from "./chrome";
import { chapters, formatTime, LAB_DURATION, type LabPlayerState } from "./lab-state";

export function LabPlayer({ player, id }: { player: LabPlayerState; id?: string }) {
  const { chapter, playing, started, time, clipTime } = player;
  const caption = chapter.captions[clipTime < chapter.duration / 2 ? 0 : 1] ?? chapter.captions[0];

  return (
    <div className="scroll-mt-40" id={id}>
      <figure className="overflow-hidden rounded-[1.75rem] bg-white p-2 shadow-[0_30px_70px_-40px_rgba(34,31,71,0.45)] ring-1 ring-[#E6E0D5] sm:p-3">
        <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-[#EFEAE1]">
          <video
            {...player.videoProps}
            aria-label={`Hanku lab walkthrough, chapter ${chapter.id}: ${chapter.title}`}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Chapter chip */}
          <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-semibold text-brand-ink shadow-sm backdrop-blur sm:top-4 sm:left-4">
            <span
              className={cn("size-1.5 rounded-full", playing ? "bg-red-500" : "bg-brand-ink/40")}
            />
            Chapter {chapter.id} · {chapter.title}
          </span>

          {/* Subtitles */}
          {started ? (
            <p
              aria-live="polite"
              className="absolute inset-x-4 bottom-4 mx-auto w-fit max-w-[min(36rem,calc(100%-2rem))] rounded-lg bg-brand-ink/80 px-3 py-1.5 text-center text-[0.75rem] leading-5 text-white sm:bottom-6 sm:text-[0.95rem] sm:leading-6"
            >
              {caption}
            </p>
          ) : null}

          {/* Play overlay */}
          {!playing ? (
            <button
              aria-label={started ? "Resume lab preview" : "Play lab preview"}
              className="group absolute inset-0 grid cursor-pointer place-items-center bg-gradient-to-t from-brand-ink/45 via-brand-ink/5 to-transparent focus-visible:outline-none"
              onClick={player.play}
              type="button"
            >
              <span className="grid size-16 place-items-center rounded-full bg-white text-primary shadow-[0_12px_30px_-8px_rgba(34,31,71,0.5)] ring-8 ring-white/35 transition-transform group-hover:scale-105 group-focus-visible:ring-primary/60 sm:size-20">
                <Play aria-hidden="true" className="ml-1 size-6 fill-current sm:size-7" />
              </span>
              {!started ? (
                <span className="absolute bottom-4 left-4 text-left text-white sm:bottom-6 sm:left-6">
                  <span className={cn(display, "block text-lg font-bold sm:text-2xl")}>
                    Inside Hanku’s Applied AI Lab
                  </span>
                  <span className="mt-1 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium backdrop-blur">
                    {formatTime(LAB_DURATION)} · 3 chapters
                  </span>
                </span>
              ) : null}
            </button>
          ) : null}
        </div>

        {/* Controls */}
        <figcaption className="flex items-center gap-3 px-2 pt-3 pb-1 sm:gap-4 sm:px-3">
          <button
            aria-label={playing ? "Pause" : "Play"}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={playing ? player.pause : player.play}
            type="button"
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-4 fill-current" />
            ) : (
              <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
            )}
          </button>
          <span className="w-[4.75rem] shrink-0 font-mono text-[0.72rem] text-brand-ink/60">
            {formatTime(time)} / {formatTime(LAB_DURATION)}
          </span>
          <div className="flex flex-1 gap-1">
            {chapters.map((c) => {
              const fill = Math.min(1, Math.max(0, (time - c.start) / (c.end - c.start)));
              return (
                <button
                  aria-label={`Play chapter ${c.id}: ${c.title}`}
                  className="group relative h-5 cursor-pointer"
                  key={c.id}
                  onClick={() => player.playChapter(c)}
                  style={{ flexGrow: c.duration }}
                  type="button"
                >
                  <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-[#EFEAE1] transition-all group-hover:h-2">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-purple"
                      style={{ width: `${fill * 100}%` }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </figcaption>
      </figure>

      {/* Chapter pills */}
      <ol className="mt-4 grid gap-2 sm:grid-cols-3">
        {chapters.map((c) => {
          const active = chapter.id === c.id && started;
          return (
            <li key={c.id}>
              <button
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-2 pr-4 text-left transition-colors",
                  active
                    ? "border-primary/30 bg-white shadow-[0_10px_24px_-16px_rgba(72,80,184,0.6)]"
                    : "border-[#E6E0D5] bg-white/60 hover:bg-white",
                )}
                onClick={() => player.playChapter(c)}
                type="button"
              >
                <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-xl bg-[#EFEAE1]">
                  <img
                    alt=""
                    className="h-full w-full object-cover"
                    decoding="async"
                    loading="lazy"
                    src={c.poster}
                  />
                  <span
                    className={cn(
                      display,
                      "absolute top-1 left-1 grid size-5 place-items-center rounded-full text-[0.65rem] font-bold",
                      active ? "bg-primary text-white" : "bg-white/90 text-brand-ink",
                    )}
                  >
                    {c.id}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-brand-ink">
                    {c.title}
                  </span>
                  <span className="block text-xs text-brand-ink/55">
                    {formatTime(c.start)}–{formatTime(c.end)}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-[0.7rem] text-brand-ink/45">
        Placeholder footage from Pexels (Allan González, Kampus Production, Gustavo Fring) until
        Hanku’s own classroom recordings are ready.
      </p>
    </div>
  );
}
