import Image from "next/image";
import { Building2, Gift, Images, Lightbulb, Microscope, Network, Rocket, UserRound } from "lucide-react";
import {
  alumni,
  alumniBenefits,
  featuredEvent,
  galleryAlbums,
  milestones,
  notices,
  placementFigures,
  recruiters,
  researchImages,
  researchSteps,
  researchThemes,
  trainingPrograms,
  upcoming,
} from "@/lib/placeholder";
import { Eyebrow, PillLink } from "./ui";

/* Gold date badge: "20 / JAN" */
function DateBadge({ day, month, className = "" }) {
  return (
    <span className={`flex size-12 shrink-0 flex-col items-center justify-center rounded-md border-2 border-gold leading-none ${className}`}>
      <span className="font-heading text-lg font-bold">{day}</span>
      <span className="text-[10px] font-semibold uppercase">{month}</span>
    </span>
  );
}

/* Small grey note under sample figures */
function SampleNote({ children, dark = false }) {
  return <p className={`mt-4 text-xs ${dark ? "text-white/60" : "text-ink/60"}`}>{children}</p>;
}

/* 02 — milestone timeline, scrolls sideways on small screens */
export function Journey() {
  return (
    <section className="bg-mist py-16 md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal>
            <Eyebrow number="02">Key milestones</Eyebrow>
            <h2 className="heading-xl mt-5 text-navy">Our journey</h2>
          </div>
          <p data-reveal className="max-w-md text-[17px] text-ink/80 lg:text-right">
            The moments that have shaped Pachamuthu Group of Institutions.
          </p>
        </div>

        <ol
          data-reveal
          className="relative mt-10 grid snap-x auto-cols-[78%] grid-flow-col gap-4 overflow-x-auto pb-4 sm:auto-cols-[42%] lg:grid-flow-row lg:grid-cols-4 lg:overflow-visible"
        >
          {milestones.map(({ year, title, text }, i) => {
            // 1st, 3rd, 5th… cards dark blue; 2nd, 4th, 6th… white
            const dark = i % 2 === 0;
            return (
              <li key={i} className="relative snap-start pt-8">
                {/* line + dot */}
                <span aria-hidden="true" className="absolute top-3 right-0 left-0 h-0.5 bg-navy/20" />
                <span aria-hidden="true" className="absolute top-1 left-5 size-5 rounded-full border-4 border-mist bg-gold" />
                <div className={`h-full rounded-xl p-5 ${dark ? "bg-navy text-white" : "bg-white text-ink ring-1 ring-line"}`}>
                  <p className={`font-heading text-3xl font-bold ${dark ? "text-gold" : "text-navy"}`}>{year}</p>
                  <h3 className={`mt-2 font-heading text-lg font-semibold ${dark ? "" : "text-navy"}`}>{title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/80" : "text-ink/75"}`}>{text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <SampleNote>Sample milestones for layout. Replace with the group&apos;s history.</SampleNote>
      </div>
    </section>
  );
}

/* 05 — placements: intro, figure band, training list and recruiters */
export function Placements() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
          <div data-reveal>
            <Eyebrow number="05">Training & placement cell</Eyebrow>
            <h2 className="heading-xl mt-5 text-navy">Placements & careers</h2>
          </div>
          <p data-reveal className="text-[17px] leading-relaxed text-ink/80">
            A placement officer and a coordinator in every college guide students towards hospital,
            industry, teaching and government careers, with mock interviews, aptitude practice and
            internships through the year.
          </p>
        </div>

        <div data-reveal className="mt-10 rounded-2xl bg-[linear-gradient(120deg,var(--color-navy),var(--color-navy-soft))] p-6 text-white sm:p-10">
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {placementFigures.map(({ value, label }) => (
              <div key={label} className="border-l-2 border-gold/60 pl-5">
                <dt className="sr-only">{label}</dt>
                <dd className="font-heading text-4xl font-bold text-gold sm:text-5xl">{value}</dd>
                <dd className="mt-2 text-sm text-white/85">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <SampleNote>Sample figures for layout. Replace with the Placement Cell&apos;s numbers.</SampleNote>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div data-reveal className="relative min-h-72 overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/placeholder/group-study.webp"
              alt="Students working together around a table"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div data-reveal>
            <h3 className="font-heading text-2xl font-semibold text-navy">Training on campus</h3>
            <ul className="mt-5 space-y-3">
              {trainingPrograms.map(({ title, text }) => (
                <li key={title} className="flex gap-3 rounded-lg bg-mist p-4">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-gold" />
                  <div>
                    <p className="font-semibold text-navy">{title}</p>
                    <p className="text-sm text-ink/75">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-heading text-2xl font-semibold text-navy">Where our students work</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {recruiters.map((r) => (
                <li key={r} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-medium text-navy">
                  <Building2 aria-hidden="true" className="size-4 text-gold-deep" />
                  {r}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href="/contact" variant="navy">Visit the placement cell</PillLink>
              <PillLink href="/contact">Placement statistics</PillLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const stepIcons = [Microscope, Lightbulb, Network, Rocket];

/* 06 — research & innovation (dark band) */
export function Research() {
  return (
    <section className="bg-navy py-16 text-white md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
          <div data-reveal>
            <Eyebrow number="06" dark>Research ecosystem</Eyebrow>
            <h2 className="heading-xl mt-5">Research & innovation</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-white/85">
              A research cell guides work across all our colleges, so a question raised in a lab
              or a hospital ward can become a paper, a product, a patent or a partnership.
            </p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Research themes</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {researchThemes.map((t) => (
                <li key={t} className="rounded-full border border-white/30 px-3 py-1 text-sm">{t}</li>
              ))}
            </ul>
            <PillLink href="/about" variant="light" className="mt-8">Explore research</PillLink>
          </div>

          <ul data-reveal className="grid h-[420px] grid-cols-[1.4fr_1fr] grid-rows-3 gap-3">
            {researchImages.map(({ image, alt, caption }, i) => (
              <li key={caption} className={`relative overflow-hidden rounded-xl ${i === 0 ? "row-span-3" : ""}`}>
                <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 30vw, 60vw" className="object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-3 pt-8 text-sm font-semibold">
                  {caption}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-t border-white/15 pt-12">
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">How research happens</p>
          <h3 data-reveal className="heading-lg mt-3">From a question to a venture</h3>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {researchSteps.map(({ step, title, text, figures, links }, i) => {
              const Icon = stepIcons[i];
              return (
                <li key={step} data-reveal className="flex flex-col rounded-xl border border-white/15 bg-white/[0.06] p-5">
                  <span className="flex size-10 items-center justify-center rounded-full border-2 border-gold font-heading font-bold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-gold">{step}</p>
                  <h4 className="mt-1 font-heading text-xl font-semibold">{title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{text}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/15 py-4">
                    {figures.map(([v, l]) => (
                      <div key={l}>
                        <dt className="sr-only">{l}</dt>
                        <dd className="font-heading text-2xl font-bold">{v}</dd>
                        <dd className="text-xs text-white/70">{l}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-4 space-y-2 text-sm">
                    {links.map((l) => (
                      <li key={l} className="flex items-center gap-2">
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-gold" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
          <SampleNote dark>Sample figures for layout. Replace with the Research Cell&apos;s numbers.</SampleNote>
        </div>
      </div>
    </section>
  );
}

const benefitIcons = [UserRound, Building2, Gift];

/* 08 — alumni */
export function Alumni() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
          <div data-reveal>
            <Eyebrow number="08">Alumni</Eyebrow>
            <h2 className="heading-xl mt-5 text-navy">Proud Pachamuthu alumni</h2>
            <p className="mt-2 font-heading text-xl font-semibold text-ink/80">Once a Pachamuthu graduate, always family</p>
            <p className="mt-5 text-[17px] leading-relaxed text-ink/80">
              The alumni association keeps graduates and the institution connected through
              reunions, career support, mentoring and shared resources.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {alumniBenefits.map(({ title, text }, i) => {
                const Icon = benefitIcons[i];
                return (
                  <li key={title} className="rounded-lg bg-mist p-4">
                    <span className="flex size-9 items-center justify-center rounded-full bg-navy text-white">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-navy">{title}</p>
                    <p className="mt-1 text-sm text-ink/75">{text}</p>
                  </li>
                );
              })}
            </ul>
            <PillLink href="/contact" variant="gold" className="mt-8">Alumni portal</PillLink>
          </div>
          <div data-reveal className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/placeholder/graduation.webp"
              alt="Graduates in caps and gowns at a graduation ceremony"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-bottom"
            />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-b border-line pb-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 data-reveal className="font-heading text-2xl font-semibold text-navy">Where our alumni work today</h3>
          <p data-reveal className="text-sm text-ink/60">Sample profiles for layout.</p>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {alumni.map(({ name, course, role }, i) => (
            <li key={i} data-reveal className="rounded-xl bg-sand p-4">
              <span
                aria-hidden="true"
                className="flex aspect-square w-full items-center justify-center rounded-lg bg-ice font-heading text-4xl font-bold text-navy/40"
              >
                <UserRound className="size-16" strokeWidth={1.2} />
              </span>
              <p className="mt-3 font-heading text-lg font-semibold text-navy">{name}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gold-deep">{course}</p>
              <p className="mt-1 text-sm text-ink/75">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 09 — news & events, notice board, gallery */
export function News() {
  return (
    <section className="bg-mist py-16 md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div data-reveal>
          <Eyebrow number="09">News & events</Eyebrow>
          <h2 className="heading-xl mt-5 text-navy">Campus bulletin</h2>
          <p className="mt-2 font-heading text-xl font-semibold text-ink/80">Stay in step with campus</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          {/* Featured event */}
          <article data-reveal className="grid overflow-hidden rounded-2xl bg-white shadow-[0_10px_40px_rgba(11,37,82,0.10)] sm:grid-cols-2">
            <div className="relative min-h-60">
              <Image src={featuredEvent.image} alt={featuredEvent.alt} fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
              <DateBadge day={featuredEvent.day} month={featuredEvent.month} className="absolute top-4 left-4 border-none bg-gold text-navy-deep" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">{featuredEvent.type}</p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-navy">{featuredEvent.title}</h3>
              <p className="mt-3 text-[15px] text-ink/75">{featuredEvent.text}</p>
              <p className="mt-4 text-sm font-medium text-navy">{featuredEvent.meta}</p>
            </div>
          </article>

          {/* Coming up */}
          <div data-reveal className="rounded-2xl bg-navy p-6 text-white">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">Coming up & recent</h3>
            <ul className="mt-4 divide-y divide-white/15">
              {upcoming.map(({ day, month, type, title }) => (
                <li key={title} className="flex items-center gap-4 py-3">
                  <DateBadge day={day} month={month} className="text-gold" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">{type}</p>
                    <p className="text-[15px] leading-snug">{title}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal>
            <h3 className="border-b-2 border-gold pb-2 text-sm font-semibold uppercase tracking-[0.14em] text-navy">Notice board</h3>
            <ul className="mt-4 space-y-3">
              {notices.map(({ from, title, date }) => (
                <li key={title} className="rounded-r-lg border-l-4 border-navy bg-white p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">{from}</p>
                  <p className="mt-1 font-medium text-navy">{title}</p>
                  <p className="mt-1 text-sm text-ink/60">{date}</p>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h3 className="flex items-center gap-2 border-b-2 border-gold pb-2 text-sm font-semibold uppercase tracking-[0.14em] text-navy">
              <Images aria-hidden="true" className="size-4" /> From the gallery
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {galleryAlbums.map(({ title, image, alt }) => (
                <li key={title}>
                  <a href="/contact" className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-lg">
                      <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="mt-2 block font-semibold text-navy group-hover:underline">{title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal className="mt-10 flex flex-wrap gap-3">
          <PillLink href="/contact" variant="gold">All events</PillLink>
          <PillLink href="/contact">All news</PillLink>
          <PillLink href="/contact">All notices</PillLink>
        </div>
      </div>
    </section>
  );
}

