import { useState, type ReactNode } from "react";
import { Info } from "lucide-react";

import { HankuLogo } from "@/components/hanku-logo";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { contact } from "./content";

/** "Sign into Classroom" dialog. Pass the design's own button as `children` (used as trigger). */
export function ClassroomDialog({ children }: { children: ReactNode }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Dialog onOpenChange={(open) => !open && setSubmitted(false)}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <HankuLogo className="mb-2 h-8 self-center sm:self-start" />
          <DialogTitle className="text-xl">Sign into Classroom</DialogTitle>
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
            <Label htmlFor="design-classroom-email">Email address</Label>
            <Input autoComplete="username" id="design-classroom-email" required type="email" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="design-classroom-password">Password</Label>
            <Input
              autoComplete="current-password"
              id="design-classroom-password"
              required
              type="password"
            />
          </div>
          {submitted ? (
            <Alert role="status">
              <Info aria-hidden="true" className="size-4" />
              <AlertDescription className="text-muted-foreground">
                Classroom sign-in isn&apos;t connected to this preview. Email{" "}
                <a
                  className="text-primary underline underline-offset-4"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>{" "}
                for access.
              </AlertDescription>
            </Alert>
          ) : null}
          <Button type="submit">Continue</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
