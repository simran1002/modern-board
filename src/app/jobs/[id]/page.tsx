import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  MapPin,
  Wifi,
  Clock,
  Banknote,
  Briefcase,
  BarChart,
  CheckCircle2,
} from "lucide-react";

import { getJob, getSimilarJobs } from "@/lib/jobs";
import {
  JOB_TYPE_LABELS,
  LEVEL_LABELS,
  formatSalary,
  timeAgo,
} from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ApplyDialog } from "@/components/apply-dialog";
import { BookmarkButton } from "@/components/bookmark-button";
import { AppliedBadge } from "@/components/applied-badge";
import { MatchBadge } from "@/components/match-badge";
import { JobCard } from "@/components/job-card";

type Params = Promise<{ id: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const job = await getJob(id);
  if (!job) return { title: "Job not found" };
  return {
    title: `${job.title} at ${job.company}`,
    description: job.description.slice(0, 155),
  };
}

export default async function JobDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const job = await getJob(id);
  if (!job) notFound();

  const salary = formatSalary(job.salaryMin, job.salaryMax, job.currency);
  const similar = await getSimilarJobs(job);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Button
        variant="ghost"
        size="sm"
        className="mb-4 -ml-2 gap-1"
        render={<Link href="/" />}
      >
        <ArrowLeft className="size-4" /> Back to jobs
      </Button>

      {/* Header card */}
      <div className="rounded-xl border bg-card p-6">
        <div className="flex items-start gap-4">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-muted text-3xl">
            {job.companyLogo ?? "🏢"}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">{job.title}</h1>
              {job.featured && <Badge>Featured</Badge>}
              <AppliedBadge jobId={job.id} />
              <MatchBadge tags={job.tags} showLabel />
            </div>
            <p className="text-muted-foreground">{job.company}</p>
          </div>
          <BookmarkButton
            jobId={job.id}
            title={job.title}
            className="size-9 shrink-0 border"
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <Meta icon={<MapPin className="size-4" />} label="Location">
            {job.location}
            {job.remote && (
              <span className="ml-1 inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400">
                <Wifi className="size-3" /> Remote
              </span>
            )}
          </Meta>
          <Meta icon={<Briefcase className="size-4" />} label="Type">
            {JOB_TYPE_LABELS[job.type]}
          </Meta>
          <Meta icon={<BarChart className="size-4" />} label="Level">
            {LEVEL_LABELS[job.level]}
          </Meta>
          <Meta icon={<Banknote className="size-4" />} label="Salary">
            {salary ?? "Not disclosed"}
          </Meta>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {job.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        <Separator className="my-5" />

        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="size-4" /> Posted {timeAgo(job.createdAt)}
          </span>
          <ApplyDialog
            jobId={job.id}
            jobTitle={job.title}
            company={job.company}
          />
        </div>
      </div>

      {/* Description */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold">About the role</h2>
        <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
          {job.description.split("\n").filter(Boolean).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* Requirements */}
      {job.requirements.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold">What we&apos;re looking for</h2>
          <ul className="mt-3 space-y-2">
            {job.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Bottom apply CTA */}
      <div className="mt-10 flex flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center">
        <h3 className="font-semibold">Interested in this role?</h3>
        <p className="text-sm text-muted-foreground">
          Submit your application to {job.company} in under a minute.
        </p>
        <ApplyDialog
          jobId={job.id}
          jobTitle={job.title}
          company={job.company}
        />
      </div>

      {/* Similar jobs */}
      {similar.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 text-lg font-semibold">Similar roles</h2>
          <div className="grid gap-3">
            {similar.map((s) => (
              <JobCard key={s.id} job={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Meta({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-muted-foreground">
        {icon}
        <span className="text-xs uppercase tracking-wide">{label}</span>
      </div>
      <div className="mt-1 font-medium">{children}</div>
    </div>
  );
}
