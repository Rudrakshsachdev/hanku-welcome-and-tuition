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

/** Page frame: centred column with 1px guide rails, used by every section in Option B. */
export const frame = "mx-auto w-full max-w-[76rem] border-x border-slate-200";
export const pad = "px-5 sm:px-8";

function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <Link aria-label="Hanku home" className="flex items-center" resetScroll to="/design-1">
      <HankuLogo className={className} />
    </Link>
  );
}

export function HeaderB() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <DesignReviewBar />
      <div className={`${frame} ${pad} flex h-14 items-center justify-between gap-6`}>
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                className="rounded-md px-2.5 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ClassroomDialog>
            <button
              className="h-8 cursor-pointer rounded-md px-3 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              type="button"
            >
              Sign into Classroom
            </button>
          </ClassroomDialog>
          <a
            className="inline-flex h-8 items-center rounded-md bg-primary px-3.5 text-sm font-medium text-white transition-colors hover:bg-primary/90"
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            className="inline-flex h-8 items-center rounded-md bg-primary px-3 text-sm font-medium text-white"
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
          <Sheet onOpenChange={setOpen} open={open}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="grid size-8 cursor-pointer place-items-center rounded-md border border-slate-200 text-slate-700"
                type="button"
              >
                <Menu aria-hidden="true" className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex w-[85vw] max-w-sm flex-col gap-0 p-0" side="right">
              <SheetHeader className="border-b border-slate-200 px-5 py-4 text-left">
                <SheetTitle>
                  <HankuLogo className="h-8" />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="grid p-2">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.label}>
                    <a
                      className="rounded-md px-3 py-2.5 text-[0.95rem] text-slate-800 hover:bg-slate-100"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto border-t border-slate-200 p-5">
                <ClassroomDialog>
                  <button
                    className="h-9 w-full cursor-pointer rounded-md border border-slate-200 text-sm font-medium"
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
  );
}

export function FooterB() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className={`${frame} grid sm:grid-cols-2 lg:grid-cols-4`}>
        <div
          className={`${pad} border-b border-slate-200 py-10 sm:col-span-2 lg:border-r lg:border-b-0`}
        >
          <Logo className="h-10" />
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
            AI, machine learning, computer vision, and robotics training with verified transcripts
            and direct hiring.
          </p>
        </div>
        <div className={`${pad} border-b border-slate-200 py-10 sm:border-r lg:border-b-0`}>
          <p className="font-mono text-[0.7rem] uppercase tracking-wider text-slate-400">Office</p>
          <address className="mt-3 text-sm leading-6 not-italic text-slate-700">
            {contact.street}
            <br />
            {contact.cityLine}
          </address>
        </div>
        <div className={`${pad} py-10`}>
          <p className="font-mono text-[0.7rem] uppercase tracking-wider text-slate-400">Contact</p>
          <a
            className="mt-3 block text-sm text-slate-700 hover:text-primary"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
          <a
            className="mt-1 block text-sm text-slate-700 hover:text-primary"
            href={contact.phoneHref}
          >
            {contact.phone}
          </a>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div
          className={`${frame} ${pad} flex flex-col gap-2 py-5 font-mono text-[0.7rem] text-slate-500 sm:flex-row sm:justify-between`}
        >
          <span>© {new Date().getFullYear()} Hanku</span>
          <span>Malvern, PA · Zero finder’s fees</span>
        </div>
      </div>
    </footer>
  );
}
