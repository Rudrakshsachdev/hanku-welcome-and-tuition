import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, PlayCircle } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { sectionIds } from "@/designs/shared/content";
import { cn } from "@/lib/utils";

import { container, display } from "./chrome";
import { LabPlayer } from "./lab-player";
import { chapters, formatTime, LAB_DURATION, type LabPlayerState } from "./lab-state";

const facts = ["4–6 hours a week", "Instructor-reviewed work", "Verified transcript"];

export function HeroD({ player }: { player: LabPlayerState }) {
  const [modalOpen, setModalOpen] = useState(false);

  const openPreview = (index = 0) => {
    const target = chapters[index];
    setModalOpen(true);
    if (target) player.playChapter(target);
  };

  return (
    <section className="px-2 pt-2 sm:px-3 sm:pt-3" id="top">
      <div className="relative isolate flex min-h-[min(86svh,50rem)] flex-col overflow-hidden rounded-[2rem] bg-brand-ink text-white">
        <BackgroundVideo onOpenChapter={openPreview} paused={modalOpen} />

        <div className={cn(container, "flex flex-1 flex-col justify-center pt-16 pb-36 sm:pt-20")}>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/85 ring-1 ring-white/20 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-[#B9BDF2]" />
              Inside a Hanku course
            </p>
            <h1
              className={cn(
                display,
                "mt-5 text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-[3.6rem] xl:text-[4.1rem]",
              )}
            >
              Learn AI by building real systems,{" "}
              <span className="text-[#C7CAF6]">with feedback on every commit.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-8 text-white/80">
              Set up Linux and Python, train models in PyTorch, and have instructors review your
              work before it goes on your verified transcript.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-[0.95rem] font-semibold text-brand-ink transition-colors hover:bg-accent"
                href={`#${sectionIds.courses}`}
              >
                Start Learning
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <button
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-5 text-[0.95rem] font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm transition-colors hover:bg-white/20"
                onClick={() => openPreview(0)}
                type="button"
              >
                <PlayCircle aria-hidden="true" className="size-5" />
                Watch Lab Preview
              </button>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/70">
              {facts.map((fact) => (
                <li className="flex items-center gap-2" key={fact}>
                  <span aria-hidden="true" className="size-1 rounded-full bg-white/50" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Dialog
        onOpenChange={(open) => {
          if (!open) player.pause();
          setModalOpen(open);
        }}
        open={modalOpen}
      >
        <DialogContent className="max-w-[min(64rem,calc(100vw-2rem))] gap-4 border-[#E6E0D5] bg-[#FBF9F5] p-4 sm:p-6">
          <DialogHeader className="pr-8 text-left">
            <DialogTitle className={cn(display, "text-xl font-bold text-brand-ink sm:text-2xl")}>
              Inside Hanku’s Applied AI Lab
            </DialogTitle>
            <DialogDescription>
              {formatTime(LAB_DURATION)} · three chapters, from setup to a verified transcript.
            </DialogDescription>
          </DialogHeader>
          <LabPlayer player={player} />
        </DialogContent>
      </Dialog>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Muted background loop: cycles the three chapter clips               */
/* ------------------------------------------------------------------ */

function BackgroundVideo({
  paused,
  onOpenChapter,
}: {
  paused: boolean;
  onOpenChapter: (index: number) => void;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const clip = chapters[index] ?? chapters[0]!;
  const stopped = paused || userPaused;

  // Respect reduced-motion: start paused on the poster frame.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setUserPaused(true);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (stopped) video.pause();
    else void video.play().catch(() => undefined);
  }, [stopped, index]);

  return (
    <>
      <video
        aria-hidden="true"
        autoPlay
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        muted
        onEnded={() => {
          setProgress(0);
          setIndex((i) => (i + 1) % chapters.length);
        }}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress(v.currentTime / v.duration);
        }}
        playsInline
        poster={clip.poster}
        preload="auto"
        ref={ref}
        src={clip.src}
        tabIndex={-1}
      />
      {/* Legibility: ink wash from the left and the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink/90 via-brand-ink/65 to-brand-ink/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-brand-ink/85 via-brand-ink/30 to-transparent"
      />

      {/* Chapter strip (bottom of hero) */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className={cn(container, "flex items-end gap-3 pb-5 sm:pb-7")}>
          <button
            aria-label={userPaused ? "Play background video" : "Pause background video"}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-white/20"
            onClick={() => setUserPaused((p) => !p)}
            type="button"
          >
            {userPaused ? (
              <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
            ) : (
              <Pause aria-hidden="true" className="size-4 fill-current" />
            )}
          </button>
          <ol className="hidden flex-1 gap-2 md:grid md:grid-cols-3">
            {chapters.map((c, i) => {
              const active = i === index;
              return (
                <li key={c.id}>
                  <button
                    className={cn(
                      "w-full cursor-pointer rounded-2xl px-4 py-3 text-left ring-1 backdrop-blur-sm transition-colors",
                      active
                        ? "bg-white/15 ring-white/35"
                        : "bg-white/5 ring-white/15 hover:bg-white/10",
                    )}
                    onClick={() => onOpenChapter(i)}
                    type="button"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="truncate text-sm font-semibold text-white">
                        <span className="mr-1.5 text-white/55">{c.id}.</span>
                        {c.title}
                      </span>
                      <span className="shrink-0 text-xs text-white/55">
                        {formatTime(c.duration)}
                      </span>
                    </span>
                    <span className="mt-2.5 block h-1 overflow-hidden rounded-full bg-white/15">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-brand-blue to-[#B9BDF2]"
                        style={{ width: `${active ? progress * 100 : 0}%` }}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="flex-1 text-xs text-white/60 md:hidden">
            Now showing: {clip.id}. {clip.title}
          </p>
        </div>
      </div>
    </>
  );
}
