import { Suspense } from "react";
import type { JobType, ExperienceLevel } from "@prisma/client";

import { getJobs, getStats } from "@/lib/jobs";
import { JobFilters } from "@/components/job-filters";
import { JobResults } from "@/components/job-results";

type SearchParams = Promise<{
  q?: string;
  type?: string;
  level?: string;
  remote?: string;
  sort?: string;
}>;

export default async function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;

  const [jobs, stats] = await Promise.all([
    getJobs({
      q: sp.q,
      type: sp.type as JobType | undefined,
      level: sp.level as ExperienceLevel | undefined,
      remote: sp.remote === "true",
      sort: sp.sort === "salary" ? "salary" : "newest",
    }),
    getStats(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Hero */}
      <section className="mb-8 text-center">
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Find your <span className="text-primary">next role</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-balance text-muted-foreground">
          Browse {stats.total} open positions from {stats.companies} companies.
          Filter by role, level, and location — then apply in seconds.
        </p>
        <div className="mt-5 flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <span>
            <strong className="text-foreground">{stats.total}</strong> jobs
          </span>
          <span>
            <strong className="text-foreground">{stats.remote}</strong> remote
          </span>
          <span>
            <strong className="text-foreground">{stats.companies}</strong>{" "}
            companies
          </span>
        </div>
      </section>

      {/* Filters + personalized results */}
      <Suspense fallback={<div className="h-16" />}>
        <JobFilters />
      </Suspense>

      <Suspense fallback={<div className="mt-6 h-40" />}>
        <JobResults jobs={jobs} />
      </Suspense>
    </div>
  );
}
