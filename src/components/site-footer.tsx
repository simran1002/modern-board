import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>
          Built with Next.js, Prisma & shadcn/ui — a demo job board.
        </p>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-foreground">
            Jobs
          </Link>
          <Link href="/post" className="hover:text-foreground">
            Post a job
          </Link>
        </div>
      </div>
    </footer>
  );
}
