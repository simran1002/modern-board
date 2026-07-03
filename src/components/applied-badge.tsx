"use client";

import { CheckCircle2 } from "lucide-react";

import { usePersonalization } from "@/components/personalization-provider";
import { cn } from "@/lib/utils";

export function AppliedBadge({
  jobId,
  className,
}: {
  jobId: string;
  className?: string;
}) {
  const { isApplied, hydrated } = usePersonalization();
  if (!hydrated || !isApplied(jobId)) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400",
        className
      )}
    >
      <CheckCircle2 className="size-3" />
      Applied
    </span>
  );
}
