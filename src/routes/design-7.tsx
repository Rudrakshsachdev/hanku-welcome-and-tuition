import { createFileRoute } from "@tanstack/react-router";

import { OptionG } from "@/designs/option-g";

/** Design review preview. Remove this file together with src/designs/option-g/. Uses Inter from the root. */
export const Route = createFileRoute("/design-7")({
  head: () => ({
    meta: [
      { title: "Hanku | Design 7 · Skills roadmap (review)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: OptionG,
});
