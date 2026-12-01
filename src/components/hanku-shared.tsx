import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const homeLinks = [
  { label: "Curriculum", hash: "#curriculum" },
  { label: "For Job Seekers", hash: "#learners" },
  { label: "Hiring Partners", href: "/hiring-partners" },
  { label: "About", hash: "#about" },
];

function SiteNavigation() {
  return (
    <nav aria-label="Main navigation" className="flex items-center gap-6 text-sm text-muted-foreground">
      {homeLinks.map((item) =>
        item.href ? (
          <Link className="transition-colors hover:text-foreground" key={item.label} to={item.href}>
            {item.label}
          </Link>
        ) : (
          <Link
            className="transition-colors hover:text-foreground"
            hash={item.hash}
            key={item.label}
            to="/"
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}

function ClassroomDialog() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="text-muted-foreground" variant="ghost" size="sm">
          Sign into Classroom
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Classroom sign-in</DialogTitle>
          <DialogDescription>Use your Hanku learner account to continue.</DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <label className="grid gap-1.5 text-sm font-medium" htmlFor="classroom-email">
            Email address
            <Input autoComplete="username" id="classroom-email" required type="email" />
          </label>
          <label className="grid gap-1.5 text-sm font-medium" htmlFor="classroom-password">
            Password
            <Input autoComplete="current-password" id="classroom-password" required type="password" />
          </label>
          {submitted ? (
            <p aria-live="polite" className="border-l-2 border-primary pl-3 text-sm text-muted-foreground">
              Classroom sign-in is not connected on this website yet. Contact{" "}
              <a className="text-primary underline underline-offset-4" href="mailto:info@hanku.com">
                info@hanku.com
              </a>{" "}
              for learner access.
            </p>
          ) : null}
          <Button type="submit">Continue</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function HankuHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="site-container flex h-16 items-center justify-between gap-5">
        <Link aria-label="Hanku home" className="font-display text-2xl font-semibold text-foreground" to="/">
          Hanku
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          <SiteNavigation />
          <ClassroomDialog />
          <Button asChild size="sm">
            <Link to="/enroll">Enroll Now</Link>
          </Button>
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          <ClassroomDialog />
          <Button asChild size="sm">
            <Link to="/enroll">Enroll</Link>
          </Button>
        </div>
      </div>
      <div className="site-container overflow-x-auto pb-2 lg:hidden">
        <SiteNavigation />
      </div>
    </header>
  );
}

const legalRequests = [
  "Terms of Service",
  "Privacy Statement",
  "Cookie Policy",
  "Do Not Sell My Personal Information",
];

export function HankuFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="site-container grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link className="font-display text-2xl font-semibold" to="/">
            Hanku
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
            Applied AI education, verified coursework, and direct connections to technical teams.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-3">Visit</p>
          <address className="not-italic text-sm leading-6 text-muted-foreground">
            75 Valley Stream Parkway<br />
            Malvern, PA 19355
          </address>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-3">Contact</p>
          <a className="block text-sm leading-6 text-muted-foreground hover:text-foreground" href="mailto:info@hanku.com">
            info@hanku.com
          </a>
          <a className="block text-sm leading-6 text-muted-foreground hover:text-foreground" href="tel:+14843542985">
            484-354-2985
          </a>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-3">Explore</p>
          <div className="grid gap-2 text-sm text-muted-foreground">
            <Link className="hover:text-foreground" to="/" hash="#curriculum">Curriculum</Link>
            <Link className="hover:text-foreground" to="/enroll">Enrollment</Link>
            <Link className="hover:text-foreground" to="/hiring-partners">Hiring Partners</Link>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground md:col-span-12">
          {legalRequests.map((item) => (
            <a
              aria-label={`Request ${item} from Hanku`}
              className="hover:text-foreground"
              href={`mailto:info@hanku.com?subject=${encodeURIComponent(item)}`}
              key={item}
              title={`Request ${item}`}
            >
              {item}
            </a>
          ))}
          <span className="ml-auto inline-flex items-center gap-1">© {new Date().getFullYear()} Hanku <ArrowUpRight aria-hidden="true" size={12} /></span>
        </div>
      </div>
    </footer>
  );
}