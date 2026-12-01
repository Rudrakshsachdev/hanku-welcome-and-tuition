import { createFileRoute } from "@tanstack/react-router";

import { OptionD } from "@/designs/option-d";

/** Design review preview. Remove this file together with src/designs/option-d/. */
export const Route = createFileRoute("/design-4")({
  head: () => ({
    meta: [
      { title: "Hanku | Design 4 · Video-first classroom (review)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    // Extra font for this option only, so the live site's <head> is unchanged.
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&display=swap",
      },
    ],
  }),
  component: OptionD,
});
