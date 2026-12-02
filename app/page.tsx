import Image from "next/image";
import Link from "next/link";
import HeroSlider from "./components/HeroSlider";
import AboutHome from "./components/AboutHome";
import StatsCounter from "./components/StatsCounter";
import WhyChooseUs from "./components/WhyChooseUs";
import FindYourProgram from "./components/FindYourProgram";
import ContactHome from "./components/ContactHome";
import SplitPanel from "./components/SplitPanel";

export default function Home() {
  return (
    <main className="w-full flex-1">
      <HeroSlider />
      <FindYourProgram />
      <AboutHome />
      <WhyChooseUs />
      <StatsCounter />

      <section
        id="facilities"
        className="relative flex h-[420px] w-full items-center justify-center px-5 text-center text-white md:h-[600px]"
      >
        <Image
          src="/college-slide-1.webp"
          alt="Campus garden and red-brick college building"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative">
          <h2 className="font-heading text-3xl uppercase tracking-[0.04em] sm:text-5xl">
            Our Campus
          </h2>
          <Link href="/about" className="btn-brand mt-6">
            Explore Our Campus
          </Link>
        </div>
      </section>

      <section className="pt-12 md:pt-16">
        <SplitPanel
          reverse
          tone="bg-cream"
          image="/college-slide-4.webp"
          alt="Three students in lab coats studying an anatomy model"
        >
          <p className="text-sm uppercase tracking-[0.18em]">Admissions 2026</p>
          <h2 className="section-title mt-4">Begin Your Journey With Us</h2>
          <p className="mt-5 max-w-sm text-[17px] leading-relaxed">
            Send an enquiry and our admissions team will call you back.
          </p>
          <Link href="/contact" className="btn-brand mt-7">
            Apply Now
          </Link>
        </SplitPanel>
      </section>

      <ContactHome />
    </main>
  );
}
