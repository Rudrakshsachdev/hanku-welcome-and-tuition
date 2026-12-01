import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import { HankuLogo } from "@/components/hanku-logo";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ClassroomDialog } from "@/designs/shared/classroom-dialog";
import { contact, sectionIds } from "@/designs/shared/content";
import { DesignReviewBar } from "@/designs/shared/design-switcher";

/** Plus Jakarta Sans 400–800, loaded by src/routes/design-6.tsx. */
export const display = "font-['Plus_Jakarta_Sans',Inter,ui-sans-serif,sans-serif]";
export const container = "mx-auto w-[min(100%-2.5rem,70rem)]";
export const cream = "bg-[#FAF8F5]";
export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Student pages keep employers out of the main flow: Hiring Partners links to its own page. */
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

function Logo({ className = "h-10" }: { className?: string }) {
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

export function HeaderF() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFEBE4] bg-white/95 backdrop-blur-sm">
      <DesignReviewBar />
      <div className={`${container} flex h-[4.25rem] items-center justify-between gap-6`}>
        <div className="flex items-center gap-10">
          <Logo />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            <NavItems
              className={`text-[0.925rem] font-medium text-slate-600 transition-colors hover:text-brand-ink ${focus}`}
            />
          </nav>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <ClassroomDialog>
            <button
              className={`h-10 cursor-pointer rounded-full px-4 text-sm font-semibold text-brand-ink transition-colors hover:bg-[#FAF8F5] ${focus}`}
              type="button"
            >
              Sign into Classroom
            </button>
          </ClassroomDialog>
          <a
            className={`inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 ${focus}`}
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <a
            className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-sm font-semibold text-white"
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
          <Sheet onOpenChange={setOpen} open={open}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="grid size-10 cursor-pointer place-items-center rounded-full border border-[#EFEBE4] text-brand-ink"
                type="button"
              >
                <Menu aria-hidden="true" className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex w-[85vw] max-w-sm flex-col gap-0 p-0" side="right">
              <SheetHeader className="border-b border-[#EFEBE4] px-6 py-5 text-left">
                <SheetTitle>
                  <HankuLogo className="h-9" />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="grid p-3">
                <NavItems
                  className="rounded-xl px-3 py-3.5 text-base font-medium text-brand-ink hover:bg-[#FAF8F5]"
                  onClick={() => setOpen(false)}
                />
              </nav>
              <div className="mt-auto border-t border-[#EFEBE4] p-6">
                <ClassroomDialog>
                  <button
                    className="h-11 w-full cursor-pointer rounded-full border border-[#E7E2D9] text-sm font-semibold text-brand-ink"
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

export function FooterF() {
  return (
    <footer className={`${cream} border-t border-[#EFEBE4]`}>
      <div className={`${container} grid gap-10 py-16 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo className="h-11" />
          <p className="mt-4 max-w-sm text-[0.95rem] leading-7 text-slate-600">
            Learn AI, machine learning, computer vision, and robotics step by step, with feedback on
            your work and a verified record of what you’ve learned.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className={`${display} text-sm font-bold text-brand-ink`}>Visit us</p>
          <address className="mt-3 text-[0.95rem] leading-7 not-italic text-slate-600">
            {contact.street}
            <br />
            {contact.cityLine}
          </address>
        </div>
        <div className="md:col-span-4">
          <p className={`${display} text-sm font-bold text-brand-ink`}>Questions? Ask us</p>
          <p className="mt-3 text-[0.95rem] leading-7 text-slate-600">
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
      <div className="border-t border-[#EFEBE4]">
        <div
          className={`${container} flex flex-col gap-3 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between`}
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
