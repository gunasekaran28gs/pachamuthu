import Link from "next/link";
import { topLinks } from "@/lib/site";

export default function AnnouncementBar() {
  return (
    <div className="bg-navy-deep text-white">
      <div className="flex min-h-9 items-center justify-center gap-6 px-4 py-1.5 lg:justify-between lg:px-8">
        <p className="text-center font-heading text-[11px] uppercase tracking-wide sm:text-[13px]">
          <span className="hidden sm:inline">
            Dharmapuri, Tamil Nadu
            <span aria-hidden="true" className="mx-2">|</span>
          </span>
          Scholarships for Top Scorers
        </p>
        <nav aria-label="Quick links" className="hidden gap-6 text-[15px] lg:flex">
          {topLinks.map(({ title, href }) => (
            <Link key={title} href={href} className="underline-offset-4 hover:underline">
              {title}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
