import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Menu, Phone } from "lucide-react";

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

export const display = "font-['Plus_Jakarta_Sans',Inter,ui-sans-serif,sans-serif]";

function Logo() {
  return (
    <Link aria-label="Hanku home" className="flex items-center" resetScroll to="/design-1">
      <HankuLogo className="h-10" />
    </Link>
  );
}

export function HeaderA() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      <DesignReviewBar />
      <div className="mx-auto flex h-[72px] w-[min(100%-2rem,76rem)] items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                className="text-[0.9375rem] font-medium text-slate-600 transition-colors hover:text-primary"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <ClassroomDialog>
            <button
              className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              type="button"
            >
              Sign into Classroom
            </button>
          </ClassroomDialog>
          <a
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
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
                className="grid size-9 cursor-pointer place-items-center rounded-full border border-slate-200 text-slate-700"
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
                      className="rounded-xl px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-50"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto grid gap-2 border-t border-slate-100 p-6">
                <ClassroomDialog>
                  <button
                    className="h-10 cursor-pointer rounded-full border border-slate-200 text-sm font-semibold text-slate-800"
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

export function FooterA() {
  return (
    <footer className="bg-slate-50">
      <div className="mx-auto w-[min(100%-2rem,76rem)] py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
              Hands-on courses in AI, machine learning, computer vision, and robotics, with a
              verified transcript and direct introductions to employers.
            </p>
          </div>
          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-slate-900">Visit or get in touch</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <address className="not-italic">
                  {contact.street}
                  <br />
                  {contact.cityLine}
                </address>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <a className="hover:text-primary" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <a className="hover:text-primary" href={contact.phoneHref}>
                  {contact.phone}
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-slate-900">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a className="hover:text-primary" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a className="hover:text-primary" href={`#${sectionIds.enroll}`}>
                  Enroll Now
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Hanku. All rights reserved.</span>
          <span>Malvern, Pennsylvania</span>
        </div>
      </div>
    </footer>
  );
}
