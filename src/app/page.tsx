import { Suspense } from "react";
import type { JobType, ExperienceLevel } from "@prisma/client";

import { getJobs, getStats } from "@/lib/jobs";
import { JobCard } from "@/components/job-card";
import { JobFilters } from "@/components/job-filters";
import { SearchX } from "lucide-react";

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

      {/* Filters */}
      <Suspense fallback={<div className="h-16" />}>
        <JobFilters />
      </Suspense>

      {/* Results */}
      <div className="mt-4 mb-3 text-sm text-muted-foreground">
        {jobs.length} {jobs.length === 1 ? "result" : "results"}
      </div>

      {jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-20 text-center">
          <SearchX className="mb-3 size-10 text-muted-foreground" />
          <p className="font-medium">No jobs match your filters</p>
          <p className="text-sm text-muted-foreground">
            Try clearing some filters or searching for something else.
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
