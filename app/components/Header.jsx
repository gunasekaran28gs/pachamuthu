import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import AnnouncementBar from "./AnnouncementBar";
import MenuDrawer from "./MenuDrawer";
import NavigationMenuBar from "./NavigationMenu";
import SiteSearch from "./SiteSearch";

export default function Header() {
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-line bg-white text-charcoal">
        {/* Equal side columns keep the logo in the true center */}
        <div className="flex justify-between min-[360px]:grid min-[360px]:grid-cols-[1fr_auto_1fr] items-center gap-1 px-2 py-2 min-[360px]:gap-2 min-[360px]:px-3 sm:px-4 lg:px-8">
          <div className="flex items-center gap-1 sm:gap-4">
            <MenuDrawer />
            <SiteSearch />
          </div>

          <Link href="/" className="flex items-center gap-1 min-[360px]:gap-2 sm:gap-3">
            <Image
              src="/logo-v1.png"
              alt=""
              width={64}
              height={64}
              loading="eager"
              className="size-9 min-[360px]:size-11 lg:size-16"
            />
            <span className="font-heading font-bold uppercase leading-tight text-black">
              <span className="block text-[13px] sm:text-lg xl:inline xl:text-2xl">Pachamuthu </span>
              <span className="block text-[8px] sm:text-[11px] xl:inline xl:text-2xl">
                Group of Institutions
              </span>
            </span>
          </Link>

          <div className="flex items-center justify-end gap-1 sm:gap-3 lg:gap-5">
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              className="flex h-10 min-w-8 items-center justify-center gap-2 text-[15px] font-medium hover:text-brand"
            >
              <Phone aria-hidden="true" className="size-5" strokeWidth={1.7} />
              <span className="hidden lg:inline">Call</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label={`Email ${site.email}`}
              className="hidden size-10 items-center justify-center hover:text-brand sm:flex"
            >
              <Mail aria-hidden="true" className="size-[22px]" strokeWidth={1.7} />
            </a>
            <Link href="/contact" className="btn-brand hidden md:inline-flex">
              Apply Now
            </Link>
          </div>
        </div>

        <div className="hidden justify-center border-t border-line px-4 py-1.5 lg:flex">
          <NavigationMenuBar />
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-burgundy px-4 py-2.5 text-center text-white">
        <p className="font-heading text-sm uppercase tracking-[0.08em] sm:text-lg">
          Admissions Open 2026
        </p>
        <Link
          href="/contact"
          className="rounded-sm bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-burgundy transition-colors hover:bg-cream"
        >
          Enquire Now
        </Link>
      </div>
    </>
  );
}
