import { createFileRoute } from "@tanstack/react-router";

import { OptionC } from "@/designs/option-c";

/** Design review preview. Remove this file together with src/designs/option-c/. */
export const Route = createFileRoute("/design-3")({
  head: () => ({
    meta: [
      { title: "Hanku | Design 3 · Institutional (review)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    // Extra font for this option only, so the live site's <head> is unchanged.
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap",
      },
    ],
  }),
  component: OptionC,
});
