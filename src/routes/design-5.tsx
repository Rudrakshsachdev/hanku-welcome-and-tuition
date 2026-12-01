import { createFileRoute } from "@tanstack/react-router";

import { OptionE } from "@/designs/option-e";

/** Design review preview. Remove this file together with src/designs/option-e/. */
export const Route = createFileRoute("/design-5")({
  head: () => ({
    meta: [
      { title: "Hanku | Design 5 · Career roadmap (review)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    // Extra font for this option only, so the live site's <head> is unchanged.
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@500..800&display=swap",
      },
    ],
  }),
  component: OptionE,
});
