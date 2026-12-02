"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// `id` is the anchor the header menu links to, e.g. /#pharmacy
const programs = [
  {
    id: "arts-science",
    title: "Arts & Science",
    href: "/arts-science",
    image: "/college-1.webp",
    alt: "Arts and Science college building with a landscaped garden",
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    href: "/pharmacy",
    image: "/college-2.webp",
    alt: "Pachamuthu College of Pharmacy building entrance",
  },
  {
    id: "nursing",
    title: "Nursing",
    href: "/nursing",
    image: "/college-3.webp",
    alt: "Pachamuthu College of Nursing building",
  },
  {
    id: "health-science",
    title: "Health Science",
    href: "/health-science",
    image: "/college-4.webp",
    alt: "Students working with coloured liquids in a science lab",
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy",
    href: "/physiotherapy",
    image: "/college-5.webp",
    alt: "Student studying an anatomical model",
  },
  {
    id: "education",
    title: "Education",
    href: "/education",
    image: "/college-6.webp",
    alt: "College of Education main building at dusk",
  },
];

export default function FindYourProgram({
  title = "Find Your Program",
  subtitle = "Explore our colleges and choose the course that fits your career goals.",
}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Reduced motion: everything shows as normal, no animation
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-anim='header'] > *",
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-anim='header']", start: "top 85%", once: true },
          }
        );

        const cards = gsap.utils.toArray("[data-anim='card']");
        gsap.set(cards, { autoAlpha: 0, y: 50 });
        gsap.set("[data-anim='img']", { scale: 1.25 });

        // batch(): a desktop row staggers in together; on mobile each card
        // animates as it reaches the screen
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => {
            const pick = (sel) => batch.map((c) => c.querySelector(sel));

            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
            });
            gsap.to(pick("[data-anim='img']"), {
              scale: 1,
              duration: 1.6,
              stagger: 0.12,
              ease: "power2.out",
            });
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="institutions" className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8">
        <div data-anim="header" className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">{title}</h2>
          <p className="mt-3 text-[17px] leading-relaxed">{subtitle}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-8">
          {programs.map(({ id, title, href, image, alt }) => (
            // GSAP animates the inner wrapper, so the anchor position stays fixed
            <div key={id} id={id}>
              <div data-anim="card">
                <Link
                  href={href}
                  className="group block rounded-md bg-white p-3 shadow-[0_2px_14px_rgba(51,51,51,0.12)] transition-shadow duration-300 hover:shadow-[0_8px_28px_rgba(51,51,51,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-linen">
                    <div data-anim="img" className="absolute inset-0">
                      <Image
                        src={image}
                        alt={alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <span className="mt-3 flex items-center justify-center gap-2 bg-brand px-4 py-3 text-base font-medium text-white transition-colors group-hover:bg-brand-dark">
                    {title}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
