"use client";

import * as React from "react";
import { Sparkles, X, Plus } from "lucide-react";

import { usePersonalization } from "@/components/personalization-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const SUGGESTIONS = [
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Python",
  "Go",
  "AWS",
  "SQL",
  "Figma",
  "Swift",
];

export function SkillsDialog({ trigger }: { trigger?: React.ReactNode }) {
  const { skills, setSkills } = usePersonalization();
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<string[]>(skills);
  const [input, setInput] = React.useState("");

  // Reset the draft to the saved skills each time the dialog opens.
  function onOpenChange(next: boolean) {
    if (next) setDraft(skills);
    setOpen(next);
  }

  function add(value: string) {
    const v = value.trim();
    if (!v) return;
    setDraft((prev) =>
      prev.some((s) => s.toLowerCase() === v.toLowerCase()) ? prev : [...prev, v]
    );
    setInput("");
  }

  function remove(value: string) {
    setDraft((prev) => prev.filter((s) => s !== value));
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        render={
          (trigger as React.ReactElement) ?? (
            <Button variant="outline" size="sm" className="gap-1.5">
              <Sparkles className="size-4" />
              {skills.length ? `Skills (${skills.length})` : "Set your skills"}
            </Button>
          )
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Your skills</DialogTitle>
          <DialogDescription>
            Add skills to see a live match score on every job and sort by best
            fit. Stored only in your browser.
          </DialogDescription>
        </DialogHeader>

        <div className="py-2">
          <div className="flex flex-wrap gap-1.5">
            {draft.length === 0 && (
              <span className="text-sm text-muted-foreground">
                No skills yet — add a few below.
              </span>
            )}
            {draft.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium"
              >
                {s}
                <button
                  type="button"
                  onClick={() => remove(s)}
                  aria-label={`Remove ${s}`}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  add(input);
                }
              }}
              placeholder="Type a skill and press Enter…"
            />
            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={() => add(input)}
              aria-label="Add skill"
            >
              <Plus className="size-4" />
            </Button>
          </div>

          <div className="mt-3">
            <p className="mb-1.5 text-xs text-muted-foreground">Suggestions</p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.filter(
                (s) => !draft.some((d) => d.toLowerCase() === s.toLowerCase())
              ).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => add(s)}
                  className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  + {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => {
              setDraft([]);
            }}
          >
            Clear
          </Button>
          <Button
            onClick={() => {
              setSkills(draft);
              setOpen(false);
            }}
          >
            Save skills
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
