import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import { HankuLogo } from "@/components/hanku-logo";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ClassroomDialog } from "@/designs/shared/classroom-dialog";
import { contact, sectionIds } from "@/designs/shared/content";
import { DesignReviewBar } from "@/designs/shared/design-switcher";

export const container = "mx-auto w-[min(100%-2.5rem,72rem)]";
export const sky = "bg-[#F4F7FB]";
export const heading = "font-semibold tracking-[-0.025em] text-brand-ink";
export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Hiring Partners goes to its own page so the student flow stays about students. */
function NavItems({ className, onClick }: { className: string; onClick?: () => void }) {
  return (
    <>
      <a className={className} href={`#${sectionIds.courses}`} onClick={onClick}>
        Courses
      </a>
      <a className={className} href={`#${sectionIds.learners}`} onClick={onClick}>
        For Job Seekers
      </a>
      <Link className={className} onClick={onClick} to="/hiring-partners">
        Hiring Partners
      </Link>
      <a className={className} href={`#${sectionIds.about}`} onClick={onClick}>
        About
      </a>
    </>
  );
}

const legalLinks = [
  "Terms of Service",
  "Privacy Statement",
  "Cookie Policy",
  "Do Not Sell My Personal Information",
];

function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <Link
      aria-label="Hanku home"
      className={`flex items-center ${focus}`}
      resetScroll
      to="/design-1"
    >
      <HankuLogo className={className} />
    </Link>
  );
}

export function HeaderG() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <DesignReviewBar />
      <div className={`${container} flex h-16 items-center justify-between gap-6`}>
        <div className="flex items-center gap-9">
          <Logo />
          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            <NavItems
              className={`text-sm text-slate-600 transition-colors hover:text-brand-ink ${focus}`}
            />
          </nav>
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <ClassroomDialog>
            <button
              className={`h-9 cursor-pointer rounded-lg px-3 text-sm text-slate-700 transition-colors hover:bg-slate-100 ${focus}`}
              type="button"
            >
              Sign into Classroom
            </button>
          </ClassroomDialog>
          <a
            className={`inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary/90 ${focus}`}
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <a
            className="inline-flex h-10 items-center rounded-lg bg-primary px-3.5 text-sm font-medium text-white"
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
          <Sheet onOpenChange={setOpen} open={open}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="grid size-10 cursor-pointer place-items-center rounded-lg border border-slate-200 text-brand-ink"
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
              <nav aria-label="Mobile navigation" className="grid p-3">
                <NavItems
                  className="rounded-lg px-3 py-3.5 text-base text-brand-ink hover:bg-slate-50"
                  onClick={() => setOpen(false)}
                />
              </nav>
              <div className="mt-auto border-t border-slate-200 p-6">
                <ClassroomDialog>
                  <button
                    className="h-11 w-full cursor-pointer rounded-lg border border-slate-200 text-sm font-medium"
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

export function FooterG() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className={`${container} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <Logo className="h-10" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
            From AI literacy to job-ready machine learning: hands-on courses and a verified record
            of what you can do.
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Office</p>
          <address className="mt-3 text-sm leading-6 not-italic text-slate-700">
            {contact.street}
            <br />
            {contact.cityLine}
          </address>
        </div>
        <div className="lg:col-span-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Questions about a course?
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            <a className="hover:text-primary" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <br />
            <a className="hover:text-primary" href={contact.phoneHref}>
              {contact.phone}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-slate-100">
        <div
          className={`${container} flex flex-col gap-3 py-5 text-xs text-slate-500 md:flex-row md:items-center md:justify-between`}
        >
          <span>© {new Date().getFullYear()} Hanku. All rights reserved.</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((item) => (
              <a
                className="hover:text-brand-ink"
                href={`mailto:${contact.email}?subject=${encodeURIComponent(item)}`}
                key={item}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
