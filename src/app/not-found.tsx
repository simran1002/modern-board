import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">
        The job you&apos;re looking for may have been filled or removed.
      </p>
      <Button className="mt-6" render={<Link href="/" />}>
        Browse open jobs
      </Button>
    </div>
  );
}
