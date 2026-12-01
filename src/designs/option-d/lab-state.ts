/**
 * Chapter data and playback state for Option D's lab walkthrough player.
 *
 * Each chapter is its own short clip in public/videos/hanku-lab/ (stock footage from Pexels,
 * see CREDITS.txt there). Swap `src`/`poster`/`duration` for Hanku's own recordings later;
 * chapter timings and the duration tag are derived from `duration`.
 */
import { useCallback, useRef, useState } from "react";

const clips = [
  {
    id: 1,
    title: "Live Python & Linux Setup",
    src: "/videos/hanku-lab/ch1-live-session.mp4",
    poster: "/videos/hanku-lab/ch1-live-session.jpg",
    duration: 23.1,
    captions: [
      "Every track starts hands-on: laptops open from the first session.",
      "You set up Python and a Linux environment step by step, with an instructor on hand.",
    ],
  },
  {
    id: 2,
    title: "Building PyTorch Models",
    src: "/videos/hanku-lab/ch2-building-models.mp4",
    poster: "/videos/hanku-lab/ch2-building-models.jpg",
    duration: 7.1,
    captions: [
      "In the lab you build and train models on real data.",
      "You talk through each modelling decision, not only the final accuracy.",
    ],
  },
  {
    id: 3,
    title: "Verified Transcript Review",
    src: "/videos/hanku-lab/ch3-transcript-review.mp4",
    poster: "/videos/hanku-lab/ch3-transcript-review.jpg",
    duration: 15.7,
    captions: [
      "An instructor reviews your work with you and explains the grade.",
      "What you’ve proven is signed off and added to your verified transcript.",
    ],
  },
] as const;

export type Chapter = (typeof clips)[number] & { start: number; end: number };

export const chapters: Chapter[] = clips.reduce<Chapter[]>((acc, clip) => {
  const start = acc.at(-1)?.end ?? 0;
  return [...acc, { ...clip, start, end: start + clip.duration }];
}, []);

export const LAB_DURATION = chapters.at(-1)?.end ?? 0;

export function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function chapterAt(time: number): Chapter {
  return chapters.find((c) => time < c.end) ?? chapters[chapters.length - 1]!;
}

/** Player state shared by the hero CTA, the video frame, and the chapter pills. */
export function useLabPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playWhenReady = useRef(false);
  const [index, setIndex] = useState(0);
  const [clipTime, setClipTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  const chapter = chapters[index] ?? chapters[0]!;

  const play = useCallback(() => {
    setStarted(true);
    void videoRef.current?.play().catch(() => setPlaying(false));
  }, []);

  const pause = useCallback(() => videoRef.current?.pause(), []);

  const playChapter = useCallback(
    (target: Chapter) => {
      const next = chapters.findIndex((c) => c.id === target.id);
      setStarted(true);
      setClipTime(0);
      if (next === index && videoRef.current) {
        videoRef.current.currentTime = 0;
        play();
      } else {
        playWhenReady.current = true;
        setIndex(next);
      }
    },
    [index, play],
  );

  /** Props for the single <video> element; changing chapter swaps its src. */
  const videoProps = {
    ref: videoRef,
    src: chapter.src,
    poster: chapter.poster,
    muted: true,
    playsInline: true,
    preload: "metadata" as const,
    onCanPlay: () => {
      if (playWhenReady.current) {
        playWhenReady.current = false;
        play();
      }
    },
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onTimeUpdate: (e: { currentTarget: HTMLVideoElement }) =>
      setClipTime(e.currentTarget.currentTime),
    onEnded: () => {
      if (index < chapters.length - 1) {
        playWhenReady.current = true;
        setClipTime(0);
        setIndex(index + 1);
      } else {
        setPlaying(false);
      }
    },
  };

  return {
    chapter,
    time: chapter.start + clipTime,
    clipTime,
    playing,
    started,
    play,
    pause,
    playChapter,
    videoProps,
  };
}

export type LabPlayerState = ReturnType<typeof useLabPlayer>;
