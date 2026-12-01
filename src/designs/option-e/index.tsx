/**
 * Option E — Career-outcome roadmap (choose your starting point, beginner to hired).
 * Self-contained: delete this folder and src/routes/design-5.tsx to remove it.
 */
import { useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs, sectionIds } from "@/designs/shared/content";
import { useTuitionEstimate } from "@/designs/shared/use-tuition-estimate";
import { cn } from "@/lib/utils";

import { container, display, FooterE, HeaderE } from "./chrome";
import { EnrollE } from "./enroll";
import { findStartingPoint, type StartingPointId } from "./finder";
import { HeroE } from "./hero";
import { RoadmapE } from "./roadmap";
import { PartnersE, TranscriptE } from "./transcript";

export function OptionE() {
  const [start, setStart] = useState<StartingPointId | null>(null);
  const est = useTuitionEstimate("foundations");
  const point = findStartingPoint(start);

  return (
    <div className="min-h-screen bg-white font-sans text-brand-ink [&_section[id]]:scroll-mt-28">
      <HeaderE />
      <main>
        <HeroE
          onSeeTuition={() =>
            document.getElementById(sectionIds.enroll)?.scrollIntoView({ behavior: "smooth" })
          }
          onStart={(id) => {
            setStart(id);
            const next = findStartingPoint(id);
            if (next) est.setTrackId(next.track);
          }}
          start={start}
        />
        <RoadmapE point={point} />
        <TranscriptE />
        <PartnersE />
        <EnrollE est={est} point={point} />
        <AboutE />
      </main>
      <FooterE />
    </div>
  );
}

function AboutE() {
  return (
    <section
      className="border-t border-slate-200 bg-brand-wash py-20 sm:py-24"
      id={sectionIds.about}
    >
      <div className={cn(container, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-primary">About Hanku</p>
          <h2
            className={cn(display, "mt-3 text-[2rem] font-extrabold leading-tight text-brand-ink")}
          >
            Outcomes you can check.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Hanku combines self-paced study with expert instruction. Learners demonstrate what they
            know through coursework, assessments, and projects, and that record goes with them when
            they apply for jobs. Based in Malvern, Pennsylvania.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Accordion
            className="rounded-3xl border border-slate-200 bg-white px-6"
            collapsible
            type="single"
          >
            {faqs.map((item) => (
              <AccordionItem
                className="border-slate-100 last:border-b-0"
                key={item.q}
                value={item.q}
              >
                <AccordionTrigger className="py-4 text-left text-[0.95rem] font-semibold">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="leading-7 text-slate-600">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
