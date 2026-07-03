import Link from "next/link";
import { MapPin, Clock, Wifi, Star } from "lucide-react";
import type { Job } from "@prisma/client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  JOB_TYPE_LABELS,
  LEVEL_LABELS,
  formatSalary,
  timeAgo,
} from "@/lib/format";

export function JobCard({ job }: { job: Job }) {
  const salary = formatSalary(job.salaryMin, job.salaryMax, job.currency);

  return (
    <Link href={`/jobs/${job.id}`} className="group block">
      <Card className="relative overflow-hidden transition-all hover:border-primary/50 hover:shadow-md">
        {job.featured && (
          <span className="absolute right-0 top-0 flex items-center gap-1 rounded-bl-lg bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            <Star className="size-3 fill-current" /> Featured
          </span>
        )}
        <CardContent className="flex gap-4 p-5">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted text-2xl">
            {job.companyLogo ?? "🏢"}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-base font-semibold group-hover:text-primary">
                {job.title}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">{job.company}</p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5" />
                {job.location}
              </span>
              {job.remote && (
                <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <Wifi className="size-3.5" /> Remote
                </span>
              )}
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {timeAgo(job.createdAt)}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{JOB_TYPE_LABELS[job.type]}</Badge>
              <Badge variant="outline">{LEVEL_LABELS[job.level]}</Badge>
              {job.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {salary && (
            <div className="hidden shrink-0 flex-col items-end justify-center text-right sm:flex">
              <span className="font-semibold">{salary}</span>
              <span className="text-xs text-muted-foreground">/ year</span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
