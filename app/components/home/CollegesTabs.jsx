"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Tabs } from "@base-ui/react/tabs";
import { CheckCircle2 } from "lucide-react";
import { colleges } from "@/lib/home";
import { Eyebrow, PillLink } from "./ui";

export default function CollegesTabs() {
  const [value, setValue] = useState(colleges[0].id);
  const sectionRef = useRef(null);

  // Menu links like /#pharmacy open that college's tab
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!colleges.some((c) => c.id === id)) return;
      setValue(id);
      sectionRef.current?.scrollIntoView();
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <section ref={sectionRef} id="colleges" className="bg-mist py-16 md:py-24">
      {/* anchors for the menu, so /#pharmacy also lands here without JavaScript */}
      {colleges.map((c) => (
        <span key={c.id} id={c.id} aria-hidden="true" />
      ))}
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
          <div data-reveal>
            <Eyebrow number="03">Academics</Eyebrow>
            <h2 className="heading-xl mt-5 text-navy">Find your college</h2>
          </div>
          <p data-reveal className="text-[17px] leading-relaxed text-ink/80">
            Six colleges, one campus. Choose a college to see what it offers, then send an enquiry
            and our admissions team will call you back.
          </p>
        </div>

        <Tabs.Root
          data-reveal
          value={value}
          onValueChange={setValue}
          orientation="vertical"
          className="mt-10 grid overflow-hidden rounded-2xl bg-white shadow-[0_10px_40px_rgba(11,37,82,0.12)] lg:grid-cols-[260px_1fr]"
        >
          <Tabs.List
            aria-label="Colleges"
            className="flex gap-1 overflow-x-auto bg-navy p-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:p-3 lg:py-6"
          >
            {colleges.map((c) => (
              <Tabs.Tab
                key={c.id}
                value={c.id}
                className="shrink-0 cursor-pointer rounded-lg border-l-4 border-transparent px-4 py-3 text-left font-heading text-base font-semibold whitespace-nowrap text-white/80 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-gold data-[active]:border-gold data-[active]:bg-white data-[active]:text-navy lg:text-lg lg:whitespace-normal"
              >
                {c.name}
              </Tabs.Tab>
            ))}
          </Tabs.List>

          {colleges.map((c) => (
            <Tabs.Panel
              key={c.id}
              value={c.id}
              className="grid gap-6 p-5 outline-none sm:p-8 md:grid-cols-[1fr_0.9fr] md:gap-8"
            >
              <div className="flex flex-col">
                <h3 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
                  {c.fullName}
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-ink/80">{c.summary}</p>

                {c.recognisedBy.length > 0 && (
                  <ul className="mt-6 space-y-2 border-t border-line pt-5">
                    {c.recognisedBy.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-[15px]">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-deep" />
                        {r}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <PillLink href={c.href} variant="navy">
                    View courses
                  </PillLink>
                  <PillLink href="/contact">Enquire</PillLink>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ice md:aspect-auto md:min-h-72">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
