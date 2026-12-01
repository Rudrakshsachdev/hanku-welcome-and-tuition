/**
 * HeroEdTech — alternative homepage hero (split layout, blob backdrop, floating UI callouts).
 *
 * Standalone and not yet used by `/`. Preview it at `/hero-preview`; to swap it in, render
 * <HeroEdTech /> in place of the hero <section> in src/routes/index.tsx.
 *
 * Assets: pass `learnerImageSrc` with a transparent PNG/WebP cutout of a learner (e.g. put
 * `hero-learner.png` in /public and pass "/hero-learner.png"). Without it, a flat placeholder
 * illustration is drawn so the layout previews correctly.
 */
import { Link } from "@tanstack/react-router";
import { Check, CircleCheck, FileCode2, Flame, GitBranch, Mail, Play } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { courseTracks } from "@/lib/hanku-data";
import { cn } from "@/lib/utils";

export type HeroEdTechProps = {
  /** Transparent cutout of a learner. Falls back to a placeholder illustration. */
  learnerImageSrc?: string;
  /** Intro video URL. Without it, "Watch intro" opens a short written overview instead. */
  videoSrc?: string;
  /** Figure shown in the green learners card. Replace with a real, current number. */
  activeLearnersLabel?: string;
  className?: string;
};

const highlights = ["Hands-on engineering", "Verified coursework", "Zero finder’s fees"];

export function HeroEdTech({
  learnerImageSrc,
  videoSrc,
  activeLearnersLabel = "1K+",
  className,
}: HeroEdTechProps) {
  return (
    <section className={cn("relative overflow-hidden bg-white", className)}>
      <div className="site-container grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
        {/* Left: copy */}
        <div className="relative lg:col-span-6">
          <Starburst className="absolute -top-12 left-[58%] size-5 text-emerald-500 sm:-top-14" />

          <h1 className="font-display text-[2.5rem] font-bold leading-[1.12] tracking-[-0.03em] text-slate-900 sm:text-5xl xl:text-[3.6rem]">
            Practical AI skills
            <br />
            at your <BrushHighlight>fingertips</BrushHighlight>
          </h1>

          <p className="mt-6 max-w-[34rem] text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
            Hands-on courses in AI, machine learning, computer vision, and robotics, with a verified
            transcript that connects you directly to employers.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            {highlights.map((item) => (
              <li className="flex items-center gap-1.5" key={item}>
                <span className="grid size-4 place-items-center rounded-full bg-slate-800">
                  <Check aria-hidden="true" className="size-2.5 text-white" strokeWidth={3.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="relative mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button
              asChild
              className="h-12 rounded-md bg-primary px-6 text-[0.95rem] text-primary-foreground hover:bg-primary/90"
            >
              <Link hash="curriculum" to="/">
                Explore Courses
              </Link>
            </Button>
            <IntroDialog videoSrc={videoSrc} />
            <Sparkle className="absolute -top-3 right-[4%] hidden size-9 text-amber-400 sm:block lg:right-[-2%]" />
          </div>
        </div>

        {/* Right: visual + floating callouts (decorative) */}
        <div aria-hidden="true" className="lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
            <Blob className="absolute inset-0 h-full w-full text-brand-ink" />

            {learnerImageSrc ? (
              <img
                alt=""
                className="absolute bottom-[2%] left-[46%] h-[95%] w-auto -translate-x-1/2 object-contain object-bottom"
                src={learnerImageSrc}
              />
            ) : (
              <LearnerIllustration className="absolute bottom-[2%] left-[46%] h-[95%] w-auto -translate-x-1/2" />
            )}

            <LightbulbSketch className="absolute left-[22%] top-[22%] size-10 text-amber-400 sm:size-12" />

            <ToolTile
              className="left-0 top-[30%]"
              icon={<FileCode2 className="text-sky-600" />}
              label="Python"
            />
            <ToolTile
              className="right-[12%] top-[1%]"
              icon={<Flame className="text-[#EE4C2C]" />}
              label="PyTorch"
            />
            <ToolTile
              className="right-[1%] top-[74%] sm:top-[60%]"
              icon={<GitBranch className="text-[#F05032]" />}
              label="Git"
            />

            <LearnersCard className="right-0 top-[40%] sm:top-[25%]" label={activeLearnersLabel} />

            <div className="absolute bottom-[7%] left-[2%] flex w-[76%] max-w-[16.5rem] sm:w-[64%] items-center gap-3 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-[0_12px_32px_rgba(15,23,42,0.14)] backdrop-blur-sm sm:left-[8%] sm:p-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber-400 sm:size-12">
                <Mail className="size-4 text-white sm:size-5" strokeWidth={2.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-[0.8rem] font-semibold text-slate-900 sm:text-sm">
                    Admission confirmed
                  </span>
                  <CircleCheck className="size-4 shrink-0 fill-emerald-500 text-white" />
                </span>
                <span className="mt-0.5 block truncate text-xs text-slate-500">
                  Course track matched
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function IntroDialog({ videoSrc }: { videoSrc: string | undefined }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          className="group inline-flex cursor-pointer items-center gap-3 rounded-full text-sm font-medium text-slate-800 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
          type="button"
        >
          <span className="grid size-14 place-items-center rounded-full bg-primary/20 transition-colors group-hover:bg-primary/30">
            <span className="grid size-10 place-items-center rounded-full bg-primary text-white transition-colors group-hover:bg-primary/90">
              <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
            </span>
          </span>
          Watch intro
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Hanku in a minute</DialogTitle>
          <DialogDescription>
            Three courses, one verified transcript, and direct introductions to employers.
          </DialogDescription>
        </DialogHeader>
        {videoSrc ? (
          <video
            className="aspect-video w-full rounded-md bg-slate-900"
            controls
            preload="metadata"
            src={videoSrc}
          />
        ) : (
          <ol className="divide-y divide-border border-y border-border">
            {courseTracks.map((track) => (
              <li className="flex gap-4 py-3" key={track.id}>
                <span className="font-mono text-sm text-primary">{track.code}</span>
                <span>
                  <span className="block text-sm font-semibold">{track.name}</span>
                  <span className="block text-sm leading-6 text-muted-foreground">
                    {track.audience}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        )}
        <div className="flex flex-wrap gap-2">
          <DialogClose asChild>
            <Button asChild>
              <Link hash="curriculum" to="/">
                Explore Courses
              </Link>
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button asChild variant="outline">
              <Link to="/hiring-partners">I’m hiring</Link>
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Hand-painted amber brush stroke sitting behind a word. */
function BrushHighlight({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <svg
        aria-hidden="true"
        className="absolute -left-[5%] bottom-[0.02em] h-[0.72em] w-[112%] text-amber-400"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 300 60"
      >
        <path
          d="M6 28C60 16 150 14 294 20L290 47C196 54 92 52 10 49Z"
          fill="currentColor"
          opacity="0.92"
        />
        <path
          d="M2 21C90 11 200 9 298 14"
          opacity="0.55"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="4"
        />
        <path
          d="M12 55C110 59 214 57 286 53"
          opacity="0.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
        />
        <path
          d="M240 24C262 25 282 27 299 30M232 42C258 41 280 40 298 38"
          opacity="0.7"
          stroke="currentColor"
          strokeDasharray="14 6"
          strokeLinecap="round"
          strokeWidth="2.5"
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

function ToolTile({
  icon,
  label,
  className,
}: {
  icon: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "absolute flex flex-col items-center gap-1 rounded-xl bg-white px-2.5 py-2 shadow-[0_10px_28px_rgba(15,23,42,0.12)] sm:px-3 sm:py-2.5 [&_svg]:size-6 sm:[&_svg]:size-7",
        className,
      )}
    >
      {icon}
      <span className="font-mono text-[0.6rem] text-slate-600 sm:text-[0.65rem]">{label}</span>
    </div>
  );
}

const learnerInitials = [
  ["AK", "bg-rose-300"],
  ["PR", "bg-amber-300"],
  ["JM", "bg-sky-300"],
  ["SL", "bg-violet-300"],
] as const;

function LearnersCard({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={cn(
        "absolute w-[44%] min-w-[10rem] max-w-[15rem] overflow-hidden rounded-2xl bg-emerald-500 p-3 text-white shadow-[0_12px_32px_rgba(16,185,129,0.25)] sm:p-4",
        className,
      )}
    >
      <TopoPattern className="absolute inset-0 h-full w-full text-lime-200/40" />
      <p className="relative text-xs font-semibold sm:text-sm">Our daily active learners</p>
      <div className="relative mt-2.5 flex -space-x-2">
        {learnerInitials.map(([initials, color]) => (
          <span
            className={cn(
              "grid size-8 place-items-center rounded-full text-[0.6rem] font-semibold text-slate-800 ring-2 ring-white sm:size-9",
              color,
            )}
            key={initials}
          >
            {initials}
          </span>
        ))}
        <span className="grid size-8 place-items-center rounded-full bg-primary text-[0.6rem] font-semibold ring-2 ring-white sm:size-9 sm:text-[0.65rem]">
          {label}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Decorative SVGs                                                     */
/* ------------------------------------------------------------------ */

function starPath(points: number, outer: number, inner: number, center: number) {
  const step = Math.PI / points;
  const coords = Array.from({ length: points * 2 }, (_, i) => {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = i * step - Math.PI / 2;
    return `${(center + radius * Math.cos(angle)).toFixed(2)} ${(center + radius * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${coords.join("L")}Z`;
}

const STARBURST_PATH = starPath(10, 12, 5.5, 12);

function Starburst({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d={STARBURST_PATH} />
    </svg>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
    </svg>
  );
}

function LightbulbSketch({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 32 32"
    >
      <path d="M16 8a7.5 7.5 0 0 0-4.5 13.5c.9.7 1.5 1.7 1.5 2.8V25h6v-.7c0-1.1.6-2.1 1.5-2.8A7.5 7.5 0 0 0 16 8Z" />
      <path d="M13 28h6M14 25v-4.5l2 1.5 2-1.5V25" />
      <path d="M16 2.5v2.5M6.5 6.5l1.8 1.8M25.5 6.5l-1.8 1.8M3 15h2.5M26.5 15H29" />
    </svg>
  );
}

function Blob({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 500 500">
      <path d="M246 78C326 66 424 112 452 212C480 312 452 428 368 476C300 515 196 510 134 470C74 431 58 352 66 282C74 204 112 140 166 106C190 91 218 82 246 78Z" />
    </svg>
  );
}

function TopoPattern({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 240 120"
    >
      <g stroke="currentColor" strokeWidth="1.2">
        <path d="M-10 18C30 4 60 34 100 20S170 2 250 22" />
        <path d="M-10 36C34 20 66 52 108 38S176 18 250 40" />
        <path d="M-10 56C26 44 62 74 110 58S182 36 250 60" />
        <path d="M-10 78C38 64 70 96 116 80S186 58 250 82" />
        <path d="M-10 100C30 88 74 118 120 102S190 80 250 104" />
        <ellipse cx="190" cy="64" rx="22" ry="12" />
        <ellipse cx="190" cy="64" rx="12" ry="6" />
        <ellipse cx="44" cy="92" rx="18" ry="9" />
      </g>
    </svg>
  );
}

/** Flat placeholder learner holding notebooks. Replace via `learnerImageSrc`. */
function LearnerIllustration({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 400 560">
      {/* jacket */}
      <path
        d="M66 560C68 420 90 300 128 262C150 240 178 232 200 232S250 240 272 262C310 300 332 420 334 560Z"
        fill="#B04A52"
      />
      {/* shirt */}
      <path d="M166 236H234L248 560H152Z" fill="#F8FAFC" />
      {/* lapels */}
      <path d="M166 236L146 336L180 300Z" fill="#963C44" />
      <path d="M234 236L254 336L220 300Z" fill="#963C44" />
      {/* neck */}
      <path d="M182 192H218V236C218 246 182 246 182 236Z" fill="#D49A74" />
      {/* ears */}
      <circle cx="145" cy="156" fill="#E2A982" r="11" />
      <circle cx="255" cy="156" fill="#E2A982" r="11" />
      {/* head */}
      <ellipse cx="200" cy="150" fill="#E8B08A" rx="56" ry="62" />
      {/* hair */}
      <path
        d="M142 142C136 92 170 66 206 68C244 70 270 96 260 140C252 118 236 106 212 104C186 102 160 114 142 142Z"
        fill="#2B1D16"
      />
      {/* beard */}
      <path
        d="M150 166C156 204 180 218 200 218S244 204 250 166C240 190 222 198 200 198S160 190 150 166Z"
        fill="#3A2A20"
        opacity="0.85"
      />
      {/* smile */}
      <path d="M182 178C192 192 208 192 218 178Z" fill="#FFFFFF" />
      {/* eyes + glasses */}
      <circle cx="178" cy="148" fill="#1F2937" r="3" />
      <circle cx="222" cy="148" fill="#1F2937" r="3" />
      <g fill="none" stroke="#1F2937" strokeWidth="4">
        <circle cx="178" cy="148" r="17" />
        <circle cx="222" cy="148" r="17" />
        <path d="M195 146H205M161 144L147 140M239 144L253 140" />
      </g>
      {/* notebooks */}
      <rect
        fill="#F9C6CF"
        height="170"
        rx="6"
        transform="rotate(-9 210 400)"
        width="118"
        x="150"
        y="316"
      />
      <rect
        fill="#8EE3D6"
        height="172"
        rx="6"
        transform="rotate(-4 220 412)"
        width="116"
        x="164"
        y="328"
      />
      <rect fill="#6FD3C4" height="172" transform="rotate(-4 220 412)" width="8" x="164" y="328" />
      {/* arm + hand */}
      <path d="M116 296C118 384 150 436 196 446L218 420C186 404 162 368 158 296Z" fill="#A9434B" />
      <ellipse cx="214" cy="426" fill="#E8B08A" rx="22" ry="17" />
    </svg>
  );
}
