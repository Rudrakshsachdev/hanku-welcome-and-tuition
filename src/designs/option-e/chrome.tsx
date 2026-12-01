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

/** Headline face for Option E; loaded by src/routes/design-5.tsx only. */
export const display = "font-['Manrope',Inter,ui-sans-serif,sans-serif]";
export const container = "mx-auto w-[min(100%-2rem,74rem)]";

const legalLinks = [
  "Terms of Service",
  "Privacy Statement",
  "Cookie Policy",
  "Do Not Sell My Personal Information",
];

function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <Link aria-label="Hanku home" className="flex items-center" resetScroll to="/design-1">
      <HankuLogo className={className} />
    </Link>
  );
}

export function HeaderE() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm">
      <DesignReviewBar />
      <div className={`${container} flex h-16 items-center justify-between gap-6`}>
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-wash hover:text-brand-ink"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <ClassroomDialog>
            <button
              className="h-9 cursor-pointer rounded-full px-4 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-wash"
              type="button"
            >
              Sign into Classroom
            </button>
          </ClassroomDialog>
          <a
            className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <a
            className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-white"
            href={`#${sectionIds.enroll}`}
          >
            Enroll Now
          </a>
          <Sheet onOpenChange={setOpen} open={open}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="grid size-9 cursor-pointer place-items-center rounded-full border border-slate-200 text-brand-ink"
                type="button"
              >
                <Menu aria-hidden="true" className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex w-[85vw] max-w-sm flex-col gap-0 p-0" side="right">
              <SheetHeader className="border-b border-slate-100 px-6 py-5 text-left">
                <SheetTitle>
                  <HankuLogo className="h-9" />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="grid p-3">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.label}>
                    <a
                      className="rounded-xl px-3 py-3 text-base font-medium text-brand-ink hover:bg-brand-wash"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto border-t border-slate-100 p-6">
                <ClassroomDialog>
                  <button
                    className="h-10 w-full cursor-pointer rounded-full border border-slate-200 text-sm font-semibold text-brand-ink"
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
      {/* Logo gradient as a hairline under the header */}
      <div
        aria-hidden="true"
        className="h-0.5 bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple"
      />
    </header>
  );
}

export function FooterE() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-12`}>
        <div className="md:col-span-4">
          <Logo className="h-11" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">
            From your first Python script to verified AI engineering roles, with direct employer
            matching and zero finder’s fees.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className={`${display} text-sm font-bold text-brand-ink`}>Office</p>
          <address className="mt-3 text-sm leading-7 not-italic text-slate-600">
            {contact.street}
            <br />
            {contact.cityLine}
          </address>
        </div>
        <div className="md:col-span-2">
          <p className={`${display} text-sm font-bold text-brand-ink`}>Contact</p>
          <a
            className="mt-3 block text-sm leading-7 text-slate-600 hover:text-primary"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
          <a
            className="block text-sm leading-7 text-slate-600 hover:text-primary"
            href={contact.phoneHref}
          >
            {contact.phone}
          </a>
        </div>
        <div className="md:col-span-3">
          <p className={`${display} text-sm font-bold text-brand-ink`}>Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 text-sm leading-7 text-slate-600">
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
