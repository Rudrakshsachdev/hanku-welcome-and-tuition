import { createFileRoute } from "@tanstack/react-router";

import { OptionF } from "@/designs/option-f";

/** Design review preview. Remove this file together with src/designs/option-f/. */
export const Route = createFileRoute("/design-6")({
  head: () => ({
    meta: [
      { title: "Hanku | Design 6 · Student starter guide (review)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    // Full Plus Jakarta Sans weight range for this option only; the live <head> is unchanged.
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400..800&display=swap",
      },
    ],
  }),
  component: OptionF,
});
