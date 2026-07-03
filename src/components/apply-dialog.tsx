"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { usePersonalization } from "@/components/personalization-provider";

export function ApplyDialog({
  jobId,
  jobTitle,
  company,
}: {
  jobId: string;
  jobTitle: string;
  company: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const { isApplied, markApplied, hydrated } = usePersonalization();
  const applied = hydrated && isApplied(jobId);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      jobId,
      name: form.get("name"),
      email: form.get("email"),
      coverLetter: form.get("coverLetter"),
      resumeUrl: form.get("resumeUrl"),
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");

      markApplied(jobId);
      toast.success("Application submitted!", {
        description: `Your application for ${jobTitle} at ${company} was received.`,
      });
      setOpen(false);
    } catch (err) {
      toast.error("Could not submit application", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (applied) {
    return (
      <Button size="lg" variant="outline" disabled className="w-full gap-2 sm:w-auto">
        <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
        Applied
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button size="lg" className="w-full sm:w-auto" />}
      >
        Apply now
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={onSubmit}>
          <DialogHeader>
            <DialogTitle>Apply for {jobTitle}</DialogTitle>
            <DialogDescription>
              at {company}. Fill in your details and we&apos;ll pass them along.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full name *</Label>
              <Input id="name" name="name" required placeholder="Ada Lovelace" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="ada@example.com"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="resumeUrl">Resume / portfolio URL</Label>
              <Input
                id="resumeUrl"
                name="resumeUrl"
                type="url"
                placeholder="https://…"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="coverLetter">Cover letter</Label>
              <Textarea
                id="coverLetter"
                name="coverLetter"
                rows={4}
                placeholder="Tell us why you're a great fit…"
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="submit" disabled={submitting}>
              {submitting && <Loader2 className="size-4 animate-spin" />}
              Submit application
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
