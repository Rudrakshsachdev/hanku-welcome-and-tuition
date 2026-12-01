import { createFileRoute } from "@tanstack/react-router";

import { OptionB } from "@/designs/option-b";

/** Design review preview. Remove this file together with src/designs/option-b/. */
export const Route = createFileRoute("/design-2")({
  head: () => ({
    meta: [
      { title: "Hanku | Design 2 · Product-led (review)" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: OptionB,
});
