"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitPanel from "./SplitPanel";

gsap.registerPlugin(ScrollTrigger);

export default function AboutHome() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    once: true,
                },
            });

            tl.from(".about-label-container", {
                opacity: 0,
                y: 30,
                duration: 0.7,
                ease: "power3.out",
            })
                .from(
                    ".about-home-content",
                    {
                        opacity: 0,
                        y: 50,
                        duration: 0.9,
                        ease: "power3.out",
                    },
                    "-=0.4"
                )
                .from(
                    ".about-home-heading",
                    {
                        opacity: 0,
                        x: -30,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.4"
                )
                .from(
                    ".about-home-description",
                    {
                        opacity: 0,
                        y: 20,
                        duration: 0.6,
                        stagger: 0.15,
                        ease: "power2.out",
                    },
                    "-=0.3"
                )
                .from(
                    ".about-home-action",
                    {
                        opacity: 0,
                        y: 20,
                        duration: 0.5,
                        ease: "power2.out",
                    },
                    "-=0.2"
                );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef}>
            <SplitPanel
                image="/about-image-4.webp"
                alt="Students in uniform being welcomed at a campus ceremony"
            >
                <div className="about-label-container">
                    <span className="text-sm uppercase tracking-[0.18em]">About</span>
                </div>
                <div className="about-home-content mt-4">
                    <h2 className="about-home-heading section-title">
                        Pachamuthu Group of Institutions
                    </h2>
                    <p className="about-home-description mt-5 text-[17px] leading-relaxed">
                        We are not just preparing students for the future — we are
                        actively shaping it. With a bold vision and a commitment to
                        innovation, we are expanding the frontiers of knowledge,
                        technology, and holistic education.
                    </p>
                    <p className="about-home-description mt-4 text-[17px] leading-relaxed">
                        Our goal is to empower young minds to become changemakers,
                        leaders, and pioneers in their fields, guided by strong values
                        and a global perspective.
                    </p>
                    <div className="about-home-action mt-7">
                        <Link href="/about" className="btn-brand">
                            Read More
                            <ArrowRightIcon aria-hidden="true" className="size-4" />
                        </Link>
                    </div>
                </div>
            </SplitPanel>
        </section>
    );
}
