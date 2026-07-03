"use client";

import { Bookmark } from "lucide-react";
import { toast } from "sonner";

import { usePersonalization } from "@/components/personalization-provider";
import { cn } from "@/lib/utils";

export function BookmarkButton({
  jobId,
  title,
  className,
}: {
  jobId: string;
  title?: string;
  className?: string;
}) {
  const { isSaved, toggleSaved, hydrated } = usePersonalization();
  const saved = hydrated && isSaved(jobId);

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from saved" : "Save job"}
      aria-pressed={saved}
      title={saved ? "Saved" : "Save job"}
      onClick={(e) => {
        // The card is wrapped in a link — don't navigate.
        e.preventDefault();
        e.stopPropagation();
        toggleSaved(jobId);
        toast.success(saved ? "Removed from saved" : "Saved", {
          description: title,
          duration: 1500,
        });
      }}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        saved && "text-primary hover:text-primary",
        className
      )}
    >
      <Bookmark className={cn("size-4", saved && "fill-current")} />
    </button>
  );
}
