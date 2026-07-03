"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import type { Job } from "@prisma/client";
import { Bookmark, Sparkles, SearchX } from "lucide-react";

import { JobCard } from "@/components/job-card";
import { SkillsDialog } from "@/components/skills-dialog";
import { Button } from "@/components/ui/button";
import { usePersonalization } from "@/components/personalization-provider";
import { computeMatch } from "@/lib/match";
import { cn } from "@/lib/utils";

export function JobResults({ jobs }: { jobs: Job[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { saved, skills, hydrated } = usePersonalization();

  const savedOnly = searchParams.get("saved") === "1";
  const [bestMatch, setBestMatch] = React.useState(false);

  const toggleSavedOnly = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (savedOnly) params.delete("saved");
    else params.set("saved", "1");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  let list = jobs;
  if (savedOnly) list = list.filter((j) => saved.includes(j.id));
  if (bestMatch && skills.length) {
    list = [...list].sort(
      (a, b) =>
        computeMatch(b.tags, skills).score - computeMatch(a.tags, skills).score
    );
  }

  const hasSkills = hydrated && skills.length > 0;

  return (
    <div>
      {/* Personalization toolbar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {list.length} {list.length === 1 ? "result" : "results"}
          {savedOnly && " · saved"}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant={savedOnly ? "default" : "outline"}
            size="sm"
            onClick={toggleSavedOnly}
            className="gap-1.5"
            aria-pressed={savedOnly}
          >
            <Bookmark className={cn("size-4", savedOnly && "fill-current")} />
            Saved
            {hydrated && saved.length > 0 && (
              <span className="text-xs opacity-80">{saved.length}</span>
            )}
          </Button>

          {hasSkills && (
            <Button
              type="button"
              variant={bestMatch ? "default" : "outline"}
              size="sm"
              onClick={() => setBestMatch((v) => !v)}
              className="gap-1.5"
              aria-pressed={bestMatch}
            >
              <Sparkles className="size-4" />
              Best match
            </Button>
          )}

          <SkillsDialog />
        </div>
      </div>

      {/* Results */}
      {list.length === 0 ? (
        <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed py-20 text-center">
          <SearchX className="mb-3 size-10 text-muted-foreground" />
          <p className="font-medium">
            {savedOnly ? "No saved jobs yet" : "No jobs match your filters"}
          </p>
          <p className="text-sm text-muted-foreground">
            {savedOnly
              ? "Tap the bookmark on any job to save it for later."
              : "Try clearing some filters or searching for something else."}
          </p>
        </div>
      ) : (
        <div className="mt-3 grid gap-3">
          {list.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
