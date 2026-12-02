"use client";

import { useState } from "react";
import Link from "next/link";
import { Dialog } from "@base-ui/react/dialog";
import { Search, X } from "lucide-react";
import { mainMenu, topLinks } from "@/lib/site";

// Searches the menu links, so new menu entries are found automatically.
const entries = [...mainMenu, ...topLinks].flatMap(({ title, href, items }) =>
  items ? items.map((item) => ({ ...item, group: title })) : [{ title, href, group: "" }]
);

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const results = q
    ? entries.filter((e) => `${e.group} ${e.title}`.toLowerCase().includes(q))
    : [];

  const handleOpenChange = (next) => {
    setOpen(next);
    if (next) setQuery("");
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger
        aria-label="Search"
        className="flex size-10 cursor-pointer items-center justify-center hover:text-brand"
      >
        <Search aria-hidden="true" className="size-6" strokeWidth={1.8} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/45 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 top-0 z-50 bg-white px-4 py-6 text-charcoal outline-none transition-transform duration-300 ease-out data-ending-style:-translate-y-full data-starting-style:-translate-y-full motion-reduce:transition-none sm:py-8">
          <div className="mx-auto max-w-2xl">
            <Dialog.Title className="sr-only">Search the site</Dialog.Title>
            <div className="flex items-center gap-3 border-b border-charcoal">
              <Search aria-hidden="true" className="size-5 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search colleges and pages"
                aria-label="Search colleges and pages"
                className="h-12 min-w-0 flex-1 text-lg outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              <Dialog.Close
                aria-label="Close search"
                className="flex size-10 cursor-pointer items-center justify-center hover:text-brand"
              >
                <X aria-hidden="true" className="size-6" />
              </Dialog.Close>
            </div>
            <div aria-live="polite" className="max-h-[60vh] overflow-y-auto">
              {results.map(({ title, href, group }) => (
                <Link
                  key={`${group}-${title}`}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-3 text-lg hover:text-brand"
                >
                  {title}
                  <span className="text-sm text-charcoal/80">{group}</span>
                </Link>
              ))}
              {q && results.length === 0 && (
                <p className="py-4">No matches. Try a college name such as “Nursing”.</p>
              )}
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
