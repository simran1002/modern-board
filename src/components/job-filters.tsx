"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search, Wifi, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JOB_TYPE_OPTIONS, LEVEL_OPTIONS } from "@/lib/format";
import { cn } from "@/lib/utils";

const ALL = "all";

export function JobFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [q, setQ] = React.useState(searchParams.get("q") ?? "");

  const current = {
    type: searchParams.get("type") ?? ALL,
    level: searchParams.get("level") ?? ALL,
    sort: searchParams.get("sort") ?? "newest",
    remote: searchParams.get("remote") === "true",
  };

  const hasFilters =
    !!searchParams.get("q") ||
    current.type !== ALL ||
    current.level !== ALL ||
    current.remote ||
    current.sort !== "newest";

  const setParam = React.useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === "" || value === ALL) params.delete(key);
      else params.set(key, value);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  // Debounce the free-text search.
  React.useEffect(() => {
    const handle = setTimeout(() => {
      if ((searchParams.get("q") ?? "") !== q) setParam("q", q || null);
    }, 350);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-3 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="relative flex-1 sm:min-w-[220px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search title, company, skill…"
          className="pl-9"
          aria-label="Search jobs"
        />
      </div>

      <Select
        value={current.type}
        onValueChange={(v) => setParam("type", v)}
      >
        <SelectTrigger className="w-full sm:w-[150px]" aria-label="Job type">
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>All types</SelectItem>
          {JOB_TYPE_OPTIONS.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={current.level}
        onValueChange={(v) => setParam("level", v)}
      >
        <SelectTrigger className="w-full sm:w-[150px]" aria-label="Experience level">
          <SelectValue placeholder="Level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>All levels</SelectItem>
          {LEVEL_OPTIONS.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        type="button"
        variant={current.remote ? "default" : "outline"}
        onClick={() => setParam("remote", current.remote ? null : "true")}
        className={cn("gap-2")}
        aria-pressed={current.remote}
      >
        <Wifi className="size-4" />
        Remote
      </Button>

      <Select value={current.sort} onValueChange={(v) => setParam("sort", v)}>
        <SelectTrigger className="w-full sm:w-[150px]" aria-label="Sort by">
          <SelectValue placeholder="Sort" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newest">Newest</SelectItem>
          <SelectItem value="salary">Top salary</SelectItem>
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setQ("");
            router.push(pathname, { scroll: false });
          }}
          className="gap-1 text-muted-foreground"
        >
          <X className="size-4" /> Clear
        </Button>
      )}
    </div>
  );
}
