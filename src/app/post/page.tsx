"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JOB_TYPE_OPTIONS, LEVEL_OPTIONS } from "@/lib/format";

export default function PostJobPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = React.useState(false);
  const [type, setType] = React.useState("FULL_TIME");
  const [level, setLevel] = React.useState("MID");
  const [remote, setRemote] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      title: form.get("title"),
      company: form.get("company"),
      companyLogo: form.get("companyLogo"),
      location: form.get("location"),
      remote,
      type,
      level,
      salaryMin: form.get("salaryMin") || null,
      salaryMax: form.get("salaryMax") || null,
      tags: form.get("tags"),
      requirements: form.get("requirements"),
      description: form.get("description"),
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");

      toast.success("Job posted!");
      router.push(`/jobs/${data.id}`);
    } catch (err) {
      toast.error("Could not post job", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <Button
        variant="ghost"
        size="sm"
        className="mb-4 -ml-2 gap-1"
        render={<Link href="/" />}
      >
        <ArrowLeft className="size-4" /> Back to jobs
      </Button>

      <h1 className="text-2xl font-bold tracking-tight">Post a job</h1>
      <p className="mt-1 text-muted-foreground">
        Fill in the details below. Your listing appears on the board instantly.
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-5">
        <Field label="Job title *" htmlFor="title">
          <Input id="title" name="title" required placeholder="Senior Frontend Engineer" />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Company *" htmlFor="company">
            <Input id="company" name="company" required placeholder="Acme Inc." />
          </Field>
          <Field label="Logo emoji" htmlFor="companyLogo">
            <Input id="companyLogo" name="companyLogo" placeholder="🚀" maxLength={4} />
          </Field>
        </div>

        <Field label="Location *" htmlFor="location">
          <Input id="location" name="location" required placeholder="San Francisco, CA" />
        </Field>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={remote}
            onChange={(e) => setRemote(e.target.checked)}
            className="size-4 accent-[var(--primary)]"
          />
          This role is remote-friendly
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Employment type" htmlFor="type">
            <Select value={type} onValueChange={(v) => setType(v ?? "FULL_TIME")}>
              <SelectTrigger id="type" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {JOB_TYPE_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Experience level" htmlFor="level">
            <Select value={level} onValueChange={(v) => setLevel(v ?? "MID")}>
              <SelectTrigger id="level" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LEVEL_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Salary min (USD/yr)" htmlFor="salaryMin">
            <Input id="salaryMin" name="salaryMin" type="number" min={0} placeholder="120000" />
          </Field>
          <Field label="Salary max (USD/yr)" htmlFor="salaryMax">
            <Input id="salaryMax" name="salaryMax" type="number" min={0} placeholder="160000" />
          </Field>
        </div>

        <Field label="Skills / tags (comma-separated)" htmlFor="tags">
          <Input id="tags" name="tags" placeholder="React, TypeScript, Next.js" />
        </Field>

        <Field
          label="Requirements (one per line)"
          htmlFor="requirements"
        >
          <Textarea
            id="requirements"
            name="requirements"
            rows={4}
            placeholder={"5+ years of experience\nStrong TypeScript skills"}
          />
        </Field>

        <Field label="Description *" htmlFor="description">
          <Textarea
            id="description"
            name="description"
            required
            rows={6}
            placeholder="Describe the role, team, and what makes it exciting…"
          />
        </Field>

        <div className="flex justify-end gap-2">
          <Button variant="outline" type="button" render={<Link href="/" />}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting && <Loader2 className="size-4 animate-spin" />}
            Publish job
          </Button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
