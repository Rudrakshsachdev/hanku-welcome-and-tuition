import { cn } from "@/lib/utils";

/**
 * Official Hanku logo (circuit bulldog mark + HANKU wordmark) as a horizontal lockup.
 *
 * Source: public/hanku-logo.png (stacked). The horizontal and white files in public/brand/
 * are cut from that file with the white fill made transparent, so they sit on any surface.
 * - "color": gradient mark + ink wordmark, for white/light headers and footers.
 * - "white": single-colour white, for navy/indigo surfaces.
 */
const sources = {
  color: "/brand/hanku-logo-horizontal.png",
  white: "/brand/hanku-logo-horizontal-white.png",
} as const;

export function HankuLogo({
  variant = "color",
  className,
}: {
  variant?: keyof typeof sources | undefined;
  className?: string | undefined;
}) {
  return (
    <img
      alt="Hanku"
      className={cn("h-9 w-auto shrink-0 object-contain", className)}
      decoding="async"
      draggable={false}
      height={160}
      src={sources[variant]}
      width={485}
    />
  );
}
