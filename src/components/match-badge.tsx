"use client";

import { Sparkles } from "lucide-react";

import { usePersonalization } from "@/components/personalization-provider";
import { computeMatch, matchLabel } from "@/lib/match";
import { cn } from "@/lib/utils";

export function MatchBadge({
  tags,
  showLabel = false,
  className,
}: {
  tags: string[];
  showLabel?: boolean;
  className?: string;
}) {
  const { skills, hydrated } = usePersonalization();
  if (!hydrated || skills.length === 0) return null;

  const { score } = computeMatch(tags, skills);
  if (score <= 0) return null;

  const { label, tone } = matchLabel(score);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border bg-background/60 px-2 py-0.5 text-xs font-medium",
        tone,
        className
      )}
      title={`${score}% of this role's skills match yours`}
    >
      <Sparkles className="size-3" />
      {score}% match{showLabel ? ` · ${label}` : ""}
    </span>
  );
}
