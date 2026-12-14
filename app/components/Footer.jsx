import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa6";
import { colleges, recognitions } from "@/lib/home";
import { site } from "@/lib/site";

const social = [
  { label: "Facebook", href: "https://www.facebook.com/pachamuthu", icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/pachamuthu", icon: FaInstagram },
  { label: "YouTube", href: "#", icon: FaYoutube },
  { label: "LinkedIn", href: "#", icon: FaLinkedinIn },
];

const columns = [
  {
    title: "Our colleges",
    links: colleges.map((c) => ({ title: c.name, href: `/#${c.id}` })),
  },
  {
    title: "Quick links",
    links: [
      { title: "About us", href: "/about" },
      { title: "Facilities", href: "/#facilities" },
      { title: "Placements", href: "/#placements" },
      { title: "Gallery", href: "/contact" },
      { title: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Student support",
    links: [
      { title: "Anti-ragging cell", href: "/contact" },
      { title: "Women empowerment", href: "/contact" },
      { title: "Campus transport routes", href: "/contact" },
      { title: "University rank holders", href: "/about" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-[15px] text-white/80">
      <div className="mx-auto max-w-site px-5 pt-14 pb-8 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div className="space-y-5 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg bg-white p-2 pr-4">
              <Image src="/logo-v1.png" alt="" width={56} height={56} />
              <span className="font-heading font-bold uppercase leading-tight text-navy">
                Pachamuthu
                <span className="block text-[11px] tracking-wider">Group of Institutions</span>
              </span>
            </Link>
            <p className="max-w-xs leading-relaxed">
              Arts & science, pharmacy, nursing, allied health, physiotherapy and teacher education
              on one campus in Dharmapuri.
            </p>
            <ul className="flex gap-2">
              {social.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex size-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy-deep"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-gold">{title}</h2>
              <ul className="mt-4 space-y-2.5">
                {links.map((l) => (
                  <li key={l.title}>
                    {/* plain <a> so /#college links open the right tab */}
                    <a href={l.href} className="hover:text-white hover:underline">
                      {l.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-gold">Recognition</h2>
            <ul className="mt-4 space-y-2.5">
              {recognitions.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white hover:underline">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white hover:underline">Terms of Service</Link></li>
            <li><Link href="/mandatory-disclosures" className="hover:text-white hover:underline">Mandatory Disclosures</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
