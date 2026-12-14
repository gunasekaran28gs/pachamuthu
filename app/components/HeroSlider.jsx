"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Keyboard, A11y } from "swiper/modules";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { heroStats, slides } from "@/lib/home";
import { PillLink } from "./home/ui";

import "swiper/css";
import "swiper/css/effect-fade";

export default function HeroSlider() {
  const swiperRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Swiper's fade waits for the slide's own `transitionend` with a one-time
  // listener. The text fade-ins and photo zoom inside each slide fire their own
  // `transitionend`, which bubbles up and uses that listener, so Swiper stays
  // "animating" and ignores the arrows. Stop those events at the slide content.
  const sectionRef = useRef(null);
  useEffect(() => {
    const stop = (e) => e.stopPropagation();
    const contents = sectionRef.current?.querySelectorAll("[data-slide-content]") ?? [];
    contents.forEach((el) => el.addEventListener("transitionend", stop));
    return () => contents.forEach((el) => el.removeEventListener("transitionend", stop));
  }, []);

  const togglePlay = () => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    if (paused) swiper.autoplay.start();
    else swiper.autoplay.stop();
    setPaused(!paused);
  };

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="hero relative overflow-hidden bg-navy-deep text-white"
    >
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard, A11y]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        loop
        keyboard={{ enabled: true }}
        autoplay={{ delay: 7000, disableOnInteraction: false }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
      >
        {slides.map((slide, i) => {
          const Heading = i === 0 ? "h1" : "h2";
          const [white, gold] = slide.title;
          return (
            <SwiperSlide key={slide.id} className="!h-auto">
              <div data-slide-content className="relative flex min-h-[600px] items-center sm:min-h-[640px] lg:min-h-[720px]">
                {/* Full-bleed photo with a slow zoom while active */}
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  preload={i === 0}
                  className="hero-photo object-cover"
                />
                {/* Dark blue overlay, heavier on the text side */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-navy-deep/70 md:bg-transparent md:bg-[linear-gradient(90deg,rgba(7,26,61,0.94)_0%,rgba(11,37,82,0.82)_38%,rgba(11,37,82,0.45)_70%,rgba(11,37,82,0.25)_100%)]"
                />

                <div className="relative mx-auto w-full max-w-site px-5 pt-14 pb-28 sm:px-10 lg:px-28 lg:pb-32 2xl:px-8">
                  <p data-in className="text-xs font-semibold uppercase tracking-[0.14em] text-gold sm:text-sm">
                    {slide.eyebrow}
                  </p>
                  <Heading
                    data-in
                    style={{ "--d": "80ms" }}
                    className="mt-5 font-heading text-[2.75rem] leading-[0.95] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
                  >
                    <span className="block">{white}</span>
                    <span className="block text-gold">{gold}</span>
                  </Heading>
                  <p
                    data-in
                    style={{ "--d": "160ms" }}
                    className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-xl"
                  >
                    {slide.text}
                  </p>

                  <div data-in style={{ "--d": "240ms" }} className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                    <PillLink href={slide.cta.href} variant="gold" className="sm:text-base">
                      {slide.cta.text}
                    </PillLink>
                    <PillLink href="/contact" variant="ghost" className="sm:text-base">
                      Apply online
                    </PillLink>
                  </div>

                  <dl
                    data-in
                    style={{ "--d": "320ms" }}
                    className="mt-10 inline-grid grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/25 bg-navy-deep/30 backdrop-blur-sm"
                  >
                    {heroStats.map(({ value, label }) => (
                      <div key={label} className="flex flex-col-reverse px-4 py-3 sm:px-7 sm:py-4">
                        <dt className="text-xs text-white/85 sm:text-sm">{label}</dt>
                        <dd className="font-heading text-2xl font-bold text-gold sm:text-4xl">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Side arrows: outline on the left, filled on the right */}
      <ArrowButton
        label="Previous slide"
        icon={ChevronLeft}
        className="left-4 border-white/80 hover:bg-white hover:text-navy lg:left-8"
        onClick={() => swiperRef.current?.slidePrev()}
      />
      <ArrowButton
        label="Next slide"
        icon={ChevronRight}
        className="right-4 border-white/30 bg-navy hover:bg-gold hover:text-navy-deep lg:right-8"
        onClick={() => swiperRef.current?.slideNext()}
      />

      {/* Dots and pause, bottom right */}
      <div className="absolute right-4 bottom-6 z-10 flex items-center gap-3 lg:right-8">
        <div className="flex">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => swiperRef.current?.slideToLoop(i)}
              aria-label={`Go to slide ${i + 1} of ${slides.length}`}
              aria-current={active === i}
              className="group flex h-8 cursor-pointer items-center px-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  active === i ? "w-8 bg-gold" : "w-1.5 bg-white/60 group-hover:bg-white"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-navy"
        >
          {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
        </button>
      </div>
    </section>
  );
}

function ArrowButton({ label, icon: Icon, className, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 z-10 hidden size-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 text-white transition-colors lg:flex ${className}`}
    >
      <Icon aria-hidden="true" className="size-6" />
    </button>
  );
}
