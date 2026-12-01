import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Info, Menu } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { HankuLogo } from "@/components/hanku-logo";
import { cn } from "@/lib/utils";

type NavItem =
  | { label: string; hash: string; href?: never }
  | { label: string; href: "/hiring-partners"; hash?: never };

const navItems: NavItem[] = [
  { label: "Courses", hash: "curriculum" },
  { label: "For Job Seekers", hash: "learners" },
  { label: "Hiring Partners", href: "/hiring-partners" },
  { label: "About", hash: "about" },
];

function NavLink({
  item,
  className,
  onClick,
}: {
  item: NavItem;
  className?: string;
  onClick?: () => void;
}) {
  if (item.href) {
    return (
      <Link
        activeProps={{ className: "text-foreground" }}
        className={className}
        onClick={onClick}
        to={item.href}
      >
        {item.label}
      </Link>
    );
  }
  return (
    <Link className={className} hash={item.hash} onClick={onClick} to="/">
      {item.label}
    </Link>
  );
}

/** Standard section header: optional quiet label, heading, optional supporting line. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? <p className="mb-2 text-sm font-medium text-muted-foreground">{eyebrow}</p> : null}
      <Heading
        className={cn(
          "leading-tight text-foreground",
          Heading === "h1" ? "text-3xl leading-[1.15] sm:text-4xl" : "text-2xl sm:text-3xl",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-3 text-base leading-7 text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

function Wordmark({ className }: { className?: string }) {
  return (
    <Link aria-label="Hanku home" className="flex items-center" to="/">
      <HankuLogo className={className} />
    </Link>
  );
}

function ClassroomDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Dialog
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setSubmitted(false);
      }}
      open={open}
    >
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <HankuLogo className="mb-2 h-8 self-center sm:self-start" />
          <DialogTitle className="font-display text-xl">Sign into Classroom</DialogTitle>
          <DialogDescription>
            Use the email and password from your Hanku learner account.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="classroom-email">Email address</Label>
            <Input autoComplete="username" id="classroom-email" required type="email" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="classroom-password">Password</Label>
            <Input
              autoComplete="current-password"
              id="classroom-password"
              required
              type="password"
            />
          </div>
          {submitted ? (
            <Alert role="status">
              <Info aria-hidden="true" className="size-4" />
              <AlertDescription className="text-muted-foreground">
                Classroom sign-in isn&apos;t connected to this site yet. Email{" "}
                <a
                  className="text-primary underline underline-offset-4"
                  href="mailto:info@hanku.com"
                >
                  info@hanku.com
                </a>{" "}
                and we&apos;ll get you into your course.
              </AlertDescription>
            </Alert>
          ) : null}
          <Button type="submit">Continue</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function HankuHeader() {
  const [classroomOpen, setClassroomOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="site-container flex h-16 items-center justify-between gap-5">
        <div className="flex items-center gap-10">
          <Wordmark />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <NavLink
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                item={item}
                key={item.label}
              />
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            className="text-muted-foreground"
            onClick={() => setClassroomOpen(true)}
            size="sm"
            variant="ghost"
          >
            Sign into Classroom
          </Button>
          <Button asChild size="sm">
            <Link to="/enroll">Enroll Now</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild size="sm">
            <Link to="/enroll">Enroll Now</Link>
          </Button>
          <Sheet onOpenChange={setMenuOpen} open={menuOpen}>
            <SheetTrigger asChild>
              <Button aria-label="Open menu" size="icon" variant="outline">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent className="flex w-[85vw] max-w-sm flex-col gap-0 p-0" side="right">
              <SheetHeader className="border-b border-border px-6 py-5 text-left">
                <SheetTitle>
                  <HankuLogo className="h-9" />
                </SheetTitle>
                <SheetDescription>
                  AI, machine learning, computer vision, and robotics training.
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="grid px-3 py-3">
                {navItems.map((item) => (
                  <NavLink
                    className="rounded-md px-3 py-3 text-base text-foreground transition-colors hover:bg-secondary"
                    item={item}
                    key={item.label}
                    onClick={() => setMenuOpen(false)}
                  />
                ))}
              </nav>
              <div className="mt-auto grid gap-2 border-t border-border p-6">
                <Button
                  onClick={() => {
                    setMenuOpen(false);
                    setClassroomOpen(true);
                  }}
                  variant="outline"
                >
                  Sign into Classroom
                </Button>
                <SheetClose asChild>
                  <Button asChild>
                    <Link to="/enroll">Enroll Now</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <ClassroomDialog onOpenChange={setClassroomOpen} open={classroomOpen} />
    </header>
  );
}

const legalRequests = [
  "Terms of Service",
  "Privacy Statement",
  "Cookie Policy",
  "Do Not Sell My Personal Information",
];

const footerLinkClass =
  "text-sm leading-7 text-muted-foreground transition-colors hover:text-foreground";

export function HankuFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="site-container py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark className="h-10" />
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              Training, verified transcripts, and direct hiring across AI, machine learning,
              computer vision, and robotics.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-3">Office</p>
            <address className="text-sm leading-7 not-italic text-muted-foreground">
              75 Valley Stream Parkway
              <br />
              Malvern, PA 19355
            </address>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow mb-3">Contact</p>
            <a className={cn(footerLinkClass, "block")} href="mailto:info@hanku.com">
              info@hanku.com
            </a>
            <a className={cn(footerLinkClass, "block")} href="tel:+14843542985">
              484-354-2985
            </a>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-3">Explore</p>
            <div className="grid">
              {navItems.map((item) => (
                <NavLink className={footerLinkClass} item={item} key={item.label} />
              ))}
              <Link className={footerLinkClass} to="/enroll">
                Enrollment &amp; Tuition
              </Link>
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Hanku. All rights reserved.</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalRequests.map((item) => (
              <a
                aria-label={`Request ${item} from Hanku`}
                className="transition-colors hover:text-foreground"
                href={`mailto:info@hanku.com?subject=${encodeURIComponent(item)}`}
                key={item}
                title={`Request ${item}`}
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
