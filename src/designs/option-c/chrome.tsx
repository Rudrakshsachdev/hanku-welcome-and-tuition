import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { HankuLogo } from "@/components/hanku-logo";
import { ClassroomDialog } from "@/designs/shared/classroom-dialog";
import { DesignReviewBar } from "@/designs/shared/design-switcher";
import { contact, navLinks, sectionIds } from "@/designs/shared/content";

/** Serif for headings; loaded by src/routes/design-3.tsx so the live site is unaffected. */
export const serif = "font-['Source_Serif_4',Georgia,'Times_New_Roman',serif]";
export const container = "mx-auto w-[min(100%-2rem,72rem)]";

function Wordmark({ inverted }: { inverted?: boolean }) {
  return (
    <Link aria-label="Hanku home" className="flex items-center gap-3" resetScroll to="/design-1">
      <HankuLogo className="h-10" variant={inverted ? "white" : "color"} />
      <span
        className={`hidden h-5 w-px sm:block ${inverted ? "bg-white/25" : "bg-slate-300"}`}
        aria-hidden="true"
      />
      <span
        className={`hidden text-[0.7rem] font-medium uppercase leading-tight tracking-[0.12em] sm:block ${inverted ? "text-white/70" : "text-slate-500"}`}
      >
        Applied AI
        <br />
        Engineering
      </span>
    </Link>
  );
}

export function HeaderC() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-brand-ink text-[0.75rem] text-white/80">
        <div className={`${container} flex h-9 items-center justify-between gap-4`}>
          <span>Malvern, Pennsylvania</span>
          <span className="hidden gap-5 sm:flex">
            <a className="hover:text-white" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a className="hover:text-white" href={contact.phoneHref}>
              {contact.phone}
            </a>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <DesignReviewBar />
        <div className={`${container} flex h-[4.5rem] items-center justify-between gap-6`}>
          <Wordmark />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                className="text-[0.875rem] font-medium text-slate-700 transition-colors hover:text-primary"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-4 lg:flex">
            <ClassroomDialog>
              <button
                className="cursor-pointer text-[0.875rem] font-medium text-slate-700 underline-offset-4 hover:text-primary hover:underline"
                type="button"
              >
                Sign into Classroom
              </button>
            </ClassroomDialog>
            <a
              className="inline-flex h-10 items-center rounded-[3px] bg-primary px-5 text-[0.875rem] font-semibold text-white transition-colors hover:bg-primary/90"
              href={`#${sectionIds.enroll}`}
            >
              Enroll Now
            </a>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <a
              className="inline-flex h-9 items-center rounded-[3px] bg-primary px-4 text-sm font-semibold text-white"
              href={`#${sectionIds.enroll}`}
            >
              Enroll Now
            </a>
            <Sheet onOpenChange={setOpen} open={open}>
              <SheetTrigger asChild>
                <button
                  aria-label="Open menu"
                  className="grid size-9 cursor-pointer place-items-center rounded-[3px] border border-slate-300 text-slate-700"
                  type="button"
                >
                  <Menu aria-hidden="true" className="size-4" />
                </button>
              </SheetTrigger>
              <SheetContent className="flex w-[85vw] max-w-sm flex-col gap-0 p-0" side="right">
                <SheetHeader className="border-b border-slate-200 px-6 py-5 text-left">
                  <SheetTitle>
                    <HankuLogo className="h-9" />
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile navigation" className="grid px-3 py-3">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.label}>
                      <a
                        className="border-b border-slate-100 px-3 py-3.5 text-base text-slate-800 last:border-0"
                        href={link.href}
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto border-t border-slate-200 p-6">
                  <ClassroomDialog>
                    <button
                      className="h-10 w-full cursor-pointer rounded-[3px] border border-slate-300 text-sm font-semibold"
                      type="button"
                    >
                      Sign into Classroom
                    </button>
                  </ClassroomDialog>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}

export function FooterC() {
  return (
    <footer className="bg-brand-ink text-white/80">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Wordmark inverted />
          <p className="mt-5 max-w-sm text-sm leading-6">
            Training, verified transcripts, and direct hiring across AI, machine learning, computer
            vision, and robotics.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white">
            Office
          </p>
          <address className="mt-3 text-sm leading-7 not-italic">
            {contact.street}
            <br />
            {contact.cityLine}
          </address>
        </div>
        <div className="md:col-span-2">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white">
            Contact
          </p>
          <a
            className="mt-3 block text-sm leading-7 hover:text-white"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
          <a className="block text-sm leading-7 hover:text-white" href={contact.phoneHref}>
            {contact.phone}
          </a>
        </div>
        <div className="md:col-span-2">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white">
            Explore
          </p>
          <ul className="mt-3 text-sm leading-7">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a className="hover:text-white" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div
          className={`${container} flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:justify-between`}
        >
          <span>© {new Date().getFullYear()} Hanku. All rights reserved.</span>
          <span>Terms of Service · Privacy Statement · Cookie Policy</span>
        </div>
      </div>
    </footer>
  );
}
