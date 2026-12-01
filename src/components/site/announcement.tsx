import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Site-wide notice about the change of name, shown above the header. */
export function Announcement() {
  return (
    <div className="bg-honey text-hive">
      <p className="container-site flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-2.5 text-center text-sm font-medium">
        <span>Dr. Ian Lo’s dental practice is now Smile Hive Dental Beeton.</span>
        <span aria-hidden className="hidden sm:inline">
          ·
        </span>
        <Link
          href="/about/our-story"
          className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:no-underline"
        >
          Read our story <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </p>
    </div>
  );
}
