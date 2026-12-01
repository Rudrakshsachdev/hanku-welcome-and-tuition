# Design review options

Three homepage directions for stakeholder review. None of them replace the live `/` page.

| Route       | Folder      | Direction                                                                     |
| ----------- | ----------- | ----------------------------------------------------------------------------- |
| `/design-1` | `option-a/` | Approachable, student-first EdTech                                            |
| `/design-2` | `option-b/` | Crisp, product-led / developer-first                                          |
| `/design-3` | `option-c/` | Institutional refresh, closest to current hanku.com                           |
| `/design-4` | `option-d/` | Video-first classroom & mentor experience                                     |
| `/design-5` | `option-e/` | Career-outcome roadmap with a starting-track finder                           |
| `/design-6` | `option-f/` | First-time & career-switcher student guide (course picker, weekly study flow) |
| `/design-7` | `option-g/` | Hands-on skills & course roadmap (3-stage progression map, converter)         |

Each option's sticky header starts with `DesignReviewBar` (`shared/design-switcher.tsx`): a slim dark strip
with **1–7** links (labels show from 1280px wide) and a "Live site" link back to `/`. To ship an option, delete the
`<DesignReviewBar />` line from its `chrome.tsx`.

## Layout

- `shared/content.ts`: nav, contact details, value props, hiring steps, FAQs, sample assessments.
  Course data is re-exported from `@/lib/hanku-data` so every option shows the real curriculum.
- `shared/use-tuition-estimate.ts`: USD/INR estimator state, built on `convertUsdToInr` and
  `formatCurrency` from `@/lib/hanku-data`.
- `shared/classroom-dialog.tsx`, `shared/design-switcher.tsx`: small shared UI.
- `option-*/`: each option's header, footer, and sections. Options never import from each other.

## Removing an option

Delete `src/designs/option-x/` and its route file (`src/routes/design-N.tsx`), then drop its
entry from `shared/design-switcher.tsx`. To remove all of them, delete `src/designs/` and the three
`src/routes/design-*.tsx` files; `routeTree.gen.ts` regenerates on the next dev/build run.

## Before shipping any option

- Tuition figures in `shared/content.ts` (`sampleTuitionUsd`) are **samples**, labelled as such
  on every page. Replace them with confirmed prices (or move them into `hanku-data.ts`).
- The assessment rows and transcript excerpts are illustrative and labelled "not a real learner".
- Option A's "Watch intro" opens a written overview until a recorded video exists.

## Option D video

The lab player plays one short clip per chapter from `public/videos/hanku-lab/` (placeholder
stock footage from Pexels; credits in `CREDITS.txt` there). To use Hanku's own recordings, replace
the files or edit `src`, `poster`, and `duration` per chapter in `option-d/lab-state.ts`; the
progress bar, chapter times, and duration tag update from those values.

## Option F photo

The Design 6 hero uses `public/images/cohort/mentor-feedback.jpg`, a frame from a Pexels clip
(credits in `CREDITS.txt` there). Replace it with a photo of a real Hanku session before launch.
