import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";

import { HankuLogo } from "@/components/hanku-logo";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ClassroomDialog } from "@/designs/shared/classroom-dialog";
import { contact, navLinks, sectionIds } from "@/designs/shared/content";
import { DesignReviewBar } from "@/designs/shared/design-switcher";

/** Headline face for Option D; loaded by src/routes/design-4.tsx only. */
export const display = "font-['Bricolage_Grotesque',Inter,ui-sans-serif,sans-serif]";
export const container = "mx-auto w-[min(100%-2rem,74rem)]";

const legalLinks = [
  "Terms of Service",
  "Privacy Statement",
  "Cookie Policy",
  "Do Not Sell My Personal Information",
];

function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <Link aria-label="Hanku home" className="flex items-center" resetScroll to="/design-1">
      <HankuLogo className={className} />
    </Link>
  );
}

export function HeaderD() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#ECE7DE] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <DesignReviewBar />
      <div className={`${container} flex h-[4.25rem] items-center justify-between gap-6`}>
        <div className="flex items-center gap-9">
          <Logo />
          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                className="text-[0.9rem] font-medium text-brand-ink/70 transition-colors hover:text-brand-ink"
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
              className="h-10 cursor-pointer rounded-xl px-4 text-sm font-semibold text-brand-ink transition-colors hover:bg-[#F1ECE3]"
              type="button"
            >
              Sign into Classroom
            </button>
          </ClassroomDialog>
          <a
            className="inline-flex h-10 items-center rounded-xl bg-brand-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-primary"
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            className="inline-flex h-9 items-center rounded-xl bg-brand-ink px-4 text-sm font-semibold text-white"
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
          <Sheet onOpenChange={setOpen} open={open}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="grid size-9 cursor-pointer place-items-center rounded-xl border border-[#E3DDD2] text-brand-ink"
                type="button"
              >
                <Menu aria-hidden="true" className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              className="flex w-[85vw] max-w-sm flex-col gap-0 bg-[#FBF9F5] p-0"
              side="right"
            >
              <SheetHeader className="border-b border-[#ECE7DE] px-6 py-5 text-left">
                <SheetTitle>
                  <HankuLogo className="h-9" />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="grid p-3">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.label}>
                    <a
                      className="rounded-xl px-3 py-3 text-base font-medium text-brand-ink hover:bg-[#F1ECE3]"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto border-t border-[#ECE7DE] p-6">
                <ClassroomDialog>
                  <button
                    className="h-10 w-full cursor-pointer rounded-xl border border-[#E3DDD2] bg-white text-sm font-semibold text-brand-ink"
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

export function FooterD() {
  return (
    <footer className="border-t border-[#ECE7DE] bg-[#F5F1EA]">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-12`}>
        <div className="md:col-span-5">
          <Logo className="h-11" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-brand-ink/70">
            Hands-on AI, machine learning, computer vision, and robotics courses. Learn in real
            labs, get mentor feedback, and leave with a verified transcript.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className={`${display} text-sm font-bold text-brand-ink`}>Visit us</p>
          <address className="mt-3 text-sm leading-7 not-italic text-brand-ink/70">
            {contact.street}
            <br />
            {contact.cityLine}
          </address>
        </div>
        <div className="md:col-span-2">
          <p className={`${display} text-sm font-bold text-brand-ink`}>Talk to us</p>
          <a
            className="mt-3 block text-sm leading-7 text-brand-ink/70 hover:text-primary"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
          <a
            className="block text-sm leading-7 text-brand-ink/70 hover:text-primary"
            href={contact.phoneHref}
          >
            {contact.phone}
          </a>
        </div>
        <div className="md:col-span-2">
          <p className={`${display} text-sm font-bold text-brand-ink`}>Explore</p>
          <ul className="mt-3 text-sm leading-7 text-brand-ink/70">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a className="hover:text-primary" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[#E6E0D5]">
        <div
          className={`${container} flex flex-col gap-3 py-5 text-xs text-brand-ink/60 md:flex-row md:items-center md:justify-between`}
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
