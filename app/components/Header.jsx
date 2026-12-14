import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import AccreditationLogos from "./AccreditationLogos";
import AnnouncementBar from "./AnnouncementBar";
import MenuDrawer from "./MenuDrawer";
import NavigationMenuBar from "./NavigationMenu";

export default function Header() {
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-line bg-white text-ink">
        {/* Below xl, equal side columns center the logo; from xl it sits beside Menu to make room for the accreditation logos */}
        <div className="flex justify-between min-[360px]:grid min-[360px]:grid-cols-[1fr_auto_1fr] items-center gap-1 px-2 py-2 min-[360px]:gap-2 xl:flex xl:gap-6 min-[360px]:px-3 sm:px-4 lg:px-8">
          <div className="flex items-center">
            <MenuDrawer />
          </div>

          <Link href="/" className="flex items-center gap-1 min-[360px]:gap-2 sm:gap-3 xl:mr-auto">
            <Image
              src="/logo-v1.png"
              alt=""
              width={64}
              height={64}
              loading="eager"
              className="size-9 min-[360px]:size-11 lg:size-16"
            />
            <span className="font-heading font-bold uppercase leading-tight text-navy">
              <span className="block text-[15px] tracking-wide sm:text-xl lg:text-2xl">Pachamuthu</span>
              <span className="block text-[8px] tracking-[0.12em] sm:text-[11px] lg:text-xs">
                Group of Institutions
              </span>
            </span>
          </Link>

          <div className="flex items-center justify-end gap-1 sm:gap-2 xl:gap-3">
            <AccreditationLogos className="hidden xl:flex" />
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              className="flex size-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-mist hover:text-brand"
            >
              <Phone aria-hidden="true" className="size-5" strokeWidth={1.7} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label={`Email ${site.email}`}
              className="hidden size-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-mist hover:text-brand sm:flex"
            >
              <Mail aria-hidden="true" className="size-[22px]" strokeWidth={1.7} />
            </a>
            <Link href="/contact" className="btn-brand hidden shrink-0 whitespace-nowrap md:inline-flex">
              Apply Now
            </Link>
          </div>
        </div>

        <div className="hidden justify-center bg-navy px-4 py-1.5 lg:flex">
          <NavigationMenuBar />
        </div>
      </header>
    </>
  );
}
