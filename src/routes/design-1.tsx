import { createFileRoute } from "@tanstack/react-router";

import { OptionA } from "@/designs/option-a";

/** Design review preview. Remove this file together with src/designs/option-a/. */
export const Route = createFileRoute("/design-1")({
  head: () => ({
    meta: [
      { title: "Hanku | Design 1 · Student-first (review)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    // Extra font for this option only, so the live site's <head> is unchanged.
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&display=swap",
      },
    ],
  }),
  component: OptionA,
});
