"use client";

import { useState } from "react";
import Link from "next/link";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainMenu, site, topLinks } from "@/lib/site";
import SocialMedia from "./SocialMedia";

const rowClass =
  "flex w-full items-center justify-between border-b border-line py-3.5 text-lg hover:text-brand";

export default function MenuDrawer() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="flex h-10 cursor-pointer items-center gap-2 rounded-md bg-brand px-2.5 text-lg text-white transition-colors hover:bg-brand-dark"
      >
        <Menu aria-hidden="true" className="size-6" strokeWidth={1.8} />
        <span className="hidden sm:inline">Menu</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/45 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 left-0 z-50 flex w-[min(88vw,400px)] flex-col bg-white text-charcoal outline-none transition-transform duration-300 ease-out data-ending-style:-translate-x-full data-starting-style:-translate-x-full motion-reduce:transition-none">
          <div className="flex items-center justify-between bg-linen-light px-6 py-4">
            <Dialog.Title className="font-heading text-xl">Menu</Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className="flex size-10 cursor-pointer items-center justify-center hover:text-brand"
            >
              <X aria-hidden="true" className="size-6" />
            </Dialog.Close>
          </div>

          <nav aria-label="Main menu" className="flex-1 overflow-y-auto px-6 pb-6">
            {[...mainMenu, ...topLinks].map(({ title, href, items }) =>
              items ? (
                <details key={title} className="group">
                  <summary
                    className={`${rowClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
                  >
                    {title}
                    <ChevronDown
                      aria-hidden="true"
                      className="size-5 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <ul className="border-b border-line bg-linen-light px-4 py-2">
                    {items.map((item) => (
                      <li key={item.title}>
                        <Link
                          href={item.href}
                          onClick={close}
                          className="block py-2.5 text-base hover:text-brand"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link key={title} href={href} onClick={close} className={rowClass}>
                  {title}
                </Link>
              )
            )}
          </nav>

          <div className="space-y-3 border-t border-line p-6 text-base">
            <a href={site.phoneHref} className="block hover:text-brand">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="block hover:text-brand">
              {site.email}
            </a>
            <SocialMedia />
            <Link href="/contact" onClick={close} className="btn-brand w-full">
              Apply Now
            </Link>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
