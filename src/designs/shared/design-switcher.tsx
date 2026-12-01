import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

const designs = [
  { to: "/design-1", n: "1", label: "Student-first" },
  { to: "/design-2", n: "2", label: "Product-led" },
  { to: "/design-3", n: "3", label: "Institutional" },
  { to: "/design-4", n: "4", label: "Video lab" },
  { to: "/design-5", n: "5", label: "Career path" },
  { to: "/design-6", n: "6", label: "Starter guide" },
  { to: "/design-7", n: "7", label: "Skills roadmap" },
] as const;

/**
 * Design-review strip rendered as the first row inside each option's sticky header, so the
 * switch between designs stays visible while scrolling. Only the /design-* routes use it;
 * the live site never renders it. Remove this line from each header to ship an option.
 */
export function DesignReviewBar() {
  return (
    <div className="bg-brand-ink font-sans text-white">
      <nav
        aria-label="Design review switcher"
        className="mx-auto flex h-9 w-[min(100%-1rem,76rem)] items-center justify-center gap-3 md:justify-between"
      >
        <span className="hidden text-[0.7rem] font-medium uppercase tracking-wider text-white/55 md:inline">
          Design review
        </span>

        <div className="flex items-center gap-1">
          {designs.map((design) => (
            <Link
              activeProps={{ className: "bg-white text-brand-ink" }}
              className={cn(
                "flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white",
              )}
              inactiveProps={{ className: "text-white/70 hover:bg-white/10 hover:text-white" }}
              key={design.to}
              resetScroll
              to={design.to}
            >
              <span className="font-mono">{design.n}</span>
              <span className="hidden xl:inline">{design.label}</span>
            </Link>
          ))}
        </div>
        {/* keeps the design pills centred */}
        <span aria-hidden="true" className="hidden w-[6.5rem] md:block" />
      </nav>
    </div>
  );
}
