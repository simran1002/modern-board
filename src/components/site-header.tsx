import Link from "next/link";
import { Briefcase } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Briefcase className="size-4" />
          </span>
          <span className="text-lg tracking-tight">
            Job<span className="text-primary">Board</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="sm" render={<Link href="/" />}>
            Browse jobs
          </Button>
          <Button
            size="sm"
            className="hidden sm:inline-flex"
            render={<Link href="/post" />}
          >
            Post a job
          </Button>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
