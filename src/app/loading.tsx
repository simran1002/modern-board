import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col items-center gap-3">
        <Skeleton className="h-12 w-80" />
        <Skeleton className="h-5 w-96" />
      </div>
      <Skeleton className="h-16 w-full rounded-xl" />
      <div className="mt-6 grid gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}
