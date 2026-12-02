import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaCheck,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-[15px] text-white/85">
      <div className="mx-auto max-w-[1500px] px-4 py-14 sm:px-6 lg:px-8">
        {/* Footer Main */}
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">

          {/* About */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-3">
              <Image src="/logo-v1.png" alt="" width={80} height={80} className="rounded-md bg-white p-1.5" />

              <div>
                <div className="font-heading text-lg font-bold text-white">
                  PACHAMUTHU
                </div>

                <div className="text-xs uppercase tracking-widest">
                  Group of Institutions
                </div>
              </div>
            </div>

            <p className="max-w-sm leading-relaxed">
              Dedicated to nurturing future-ready healthcare professionals,
              scientists, educators, and leaders through state-of-the-art
              academic programs in Dharmapuri.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/pachamuthu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-charcoal transition-colors hover:bg-cream"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/pachamuthu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-charcoal transition-colors hover:bg-cream"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-charcoal transition-colors hover:bg-cream"
              >
                <FaYoutube />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-charcoal transition-colors hover:bg-cream"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Our Colleges */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Our Colleges
            </h4>

            <ul className="space-y-3">
              <li>
                <Link
                  href="/#institutions"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Arts &amp; Science
                </Link>
              </li>

              <li>
                <Link
                  href="/#institutions"
                  className="transition-colors hover:text-white hover:underline"
                >
                  College of Nursing
                </Link>
              </li>

              <li>
                <Link
                  href="/#institutions"
                  className="transition-colors hover:text-white hover:underline"
                >
                  College of Pharmacy
                </Link>
              </li>

              <li>
                <Link
                  href="/#institutions"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Physiotherapy (BPT)
                </Link>
              </li>

              <li>
                <Link
                  href="/#institutions"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Allied Health Sciences
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals & Info */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Portals &amp; Info
            </h4>

            <ul className="space-y-3">
              <li>
                <Link
                  href="/#achievers"
                  className="transition-colors hover:text-white hover:underline"
                >
                  University Rank Holders
                </Link>
              </li>

              <li>
                <Link
                  href="/#placements"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Placement Cell
                </Link>
              </li>

              <li>
                <Link
                  href="/#committees"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Anti-Ragging Cell
                </Link>
              </li>

              <li>
                <Link
                  href="/#committees"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Women Empowerment
                </Link>
              </li>

              <li>
                <Link
                  href="/#contact"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Campus Transport Routes
                </Link>
              </li>
            </ul>
          </div>

          {/* Affiliations */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Affiliations
            </h4>

            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <FaCheck className="mt-1 shrink-0 text-cream" />
                <span>Approved by UGC</span>
              </div>

              <div className="flex items-start gap-2">
                <FaCheck className="mt-1 shrink-0 text-cream" />
                <span>Indian Nursing Council (INC)</span>
              </div>

              <div className="flex items-start gap-2">
                <FaCheck className="mt-1 shrink-0 text-cream" />
                <span>Pharmacy Council of India (PCI)</span>
              </div>

              <div className="flex items-start gap-2">
                <FaCheck className="mt-1 shrink-0 text-cream" />
                <span>TN M.G.R. Medical University</span>
              </div>

              <div className="flex items-start gap-2">
                <FaCheck className="mt-1 shrink-0 text-cream" />
                <span>Periyar University, Salem</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-6 text-sm sm:flex-row">
          <div>
            © 2026 Pachamuthu Group Institutions. All Rights Reserved.
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white hover:underline"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-white hover:underline"
            >
              Terms of Service
            </Link>

            <Link
              href="/mandatory-disclosures"
              className="transition-colors hover:text-white hover:underline"
            >
              Mandatory Disclosures
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}