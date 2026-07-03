"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import type { Job } from "@prisma/client";
import {
  Search,
  Briefcase,
  Moon,
  Sun,
  Bookmark,
  PlusCircle,
  CornerDownLeft,
} from "lucide-react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { usePersonalization } from "@/components/personalization-provider";
import { JOB_TYPE_LABELS, formatSalary } from "@/lib/format";

export function CommandMenu() {
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const { saved } = usePersonalization();

  const [open, setOpen] = React.useState(false);
  const [jobs, setJobs] = React.useState<Job[]>([]);
  const [loaded, setLoaded] = React.useState(false);

  // ⌘K / Ctrl+K toggles the palette anywhere.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Lazy-load the job list the first time the palette opens.
  React.useEffect(() => {
    if (open && !loaded) {
      fetch("/api/jobs")
        .then((r) => r.json())
        .then((data: Job[]) => {
          setJobs(data);
          setLoaded(true);
        })
        .catch(() => setLoaded(true));
    }
  }, [open, loaded]);

  const go = React.useCallback(
    (fn: () => void) => {
      setOpen(false);
      // Let the dialog close before navigating.
      requestAnimationFrame(fn);
    },
    []
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-8 items-center gap-2 rounded-lg border bg-background px-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted"
        aria-label="Open command menu"
      >
        <Search className="size-4" />
        <span className="hidden sm:inline">Search…</span>
        <kbd className="pointer-events-none hidden select-none items-center gap-0.5 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium sm:inline-flex">
          ⌘K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false} className="overflow-hidden p-0 sm:max-w-xl">
          <DialogTitle className="sr-only">Command menu</DialogTitle>
          <Command
            className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
            filter={(value, search) =>
              value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0
            }
          >
            <div className="flex items-center gap-2 border-b px-3">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <Command.Input
                autoFocus
                placeholder="Search jobs or jump to…"
                className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>

            <Command.List className="max-h-80 overflow-y-auto overscroll-contain p-1.5">
              <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                No results found.
              </Command.Empty>

              <Command.Group heading="Actions">
                <Item
                  value="post a job new listing"
                  onSelect={() => go(() => router.push("/post"))}
                >
                  <PlusCircle className="size-4" /> Post a job
                </Item>
                <Item
                  value="saved bookmarked jobs"
                  onSelect={() => go(() => router.push("/?saved=1"))}
                >
                  <Bookmark className="size-4" /> View saved jobs
                  <span className="ml-auto text-xs text-muted-foreground">
                    {saved.length}
                  </span>
                </Item>
                <Item
                  value="toggle theme dark light mode"
                  onSelect={() =>
                    setTheme(resolvedTheme === "dark" ? "light" : "dark")
                  }
                >
                  {resolvedTheme === "dark" ? (
                    <Sun className="size-4" />
                  ) : (
                    <Moon className="size-4" />
                  )}
                  Toggle theme
                </Item>
              </Command.Group>

              <Command.Group heading="Jobs">
                {jobs.map((job) => (
                  <Item
                    key={job.id}
                    value={`${job.title} ${job.company} ${job.tags.join(" ")}`}
                    onSelect={() => go(() => router.push(`/jobs/${job.id}`))}
                  >
                    <span className="text-base leading-none">
                      {job.companyLogo ?? "🏢"}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate">{job.title}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {job.company} · {JOB_TYPE_LABELS[job.type]}
                      </span>
                    </span>
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                      {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
                    </span>
                  </Item>
                ))}
              </Command.Group>
            </Command.List>

            <div className="flex items-center justify-between border-t px-3 py-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Briefcase className="size-3" /> JobBoard
              </span>
              <span className="flex items-center gap-1">
                <CornerDownLeft className="size-3" /> to select
              </span>
            </div>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Item({
  value,
  onSelect,
  children,
}: {
  value: string;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm outline-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
    >
      {children}
    </Command.Item>
  );
}
