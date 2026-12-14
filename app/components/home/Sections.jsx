import Image from "next/image";
import {
  ChevronDown,
  Compass,
  Lightbulb,
  MapPin,
  PencilLine,
  Phone,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { campusLife, colleges, leaders, recognitions, strengths } from "@/lib/home";
import { facilities } from "@/lib/placeholder";
import { site } from "@/lib/site";
import { Eyebrow, PillLink } from "./ui";

const strengthIcons = [Users, Target, Trophy, Lightbulb];

/* 03 — strengths band and leadership */
export function Strengths() {
  return (
    <section id="placements" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
          <div data-reveal>
            <Eyebrow number="04">Why study with us</Eyebrow>
            <h2 className="heading-xl mt-5 text-navy">From campus to career</h2>
          </div>
          <p data-reveal className="text-[17px] leading-relaxed text-ink/80">
            Excellence defined through infrastructure, innovation and outcome-based education, with
            support that continues until students start their careers.
          </p>
        </div>

        <div
          data-reveal
          className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-navy bg-[linear-gradient(120deg,var(--color-navy),var(--color-navy-soft))] text-white sm:grid-cols-2 lg:grid-cols-4"
        >
          {strengths.map(({ title, text }, i) => {
            const Icon = strengthIcons[i];
            return (
              <div key={title} className="p-6 sm:p-8 lg:border-l lg:border-white/15 lg:first:border-l-0">
                <Icon aria-hidden="true" className="size-8 text-gold" strokeWidth={1.6} />
                <h3 className="mt-5 font-heading text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">{text}</p>
              </div>
            );
          })}
        </div>

        {/* Leadership */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.1fr] lg:gap-8">
          {leaders.map(({ role, image, alt }) => (
            <figure key={role} data-reveal className="overflow-hidden rounded-xl bg-sand">
              <div className="relative aspect-[4/3]">
                <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
              </div>
              <figcaption className="flex items-center justify-between gap-3 p-5">
                <span className="font-heading text-xl font-semibold text-navy">{role}</span>
                <a href="/about" className="text-sm font-medium text-navy underline underline-offset-4 hover:text-gold-deep">
                  Read message
                </a>
              </figcaption>
            </figure>
          ))}
          <div data-reveal className="flex flex-col justify-center rounded-xl bg-mist p-6 sm:col-span-2 sm:p-8 lg:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">Leadership</p>
            <h3 className="mt-3 font-heading text-2xl font-semibold text-navy">
              Guided by people who built this campus
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/80">
              Read messages from our Chairman, Vice-Chairman and Managing Director, and our mission,
              vision and core values.
            </p>
            <PillLink href="/about" className="mt-6 self-start">
              Our leadership
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 04 — facilities mosaic */
export function Facilities() {
  return (
    <section id="facilities" className="bg-mist py-16 md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div data-reveal className="max-w-2xl">
            <Eyebrow number="07">Infrastructure</Eyebrow>
            <h2 className="heading-xl mt-5 text-navy">Campus facilities</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink/80">
              A central library, smart classrooms, laboratories and a fleet of college buses: the
              campus is equipped for every part of the working day.
            </p>
          </div>
          <PillLink data-reveal href="/about" className="self-start lg:self-auto">
            All facilities
          </PillLink>
        </div>

        <ul className="mt-10 grid auto-rows-[220px] gap-3 sm:grid-cols-2 lg:auto-rows-[200px] lg:grid-cols-4">
          {facilities.map(({ title, text, image, alt }, i) => (
            <li
              key={title}
              data-reveal
              className={`group relative overflow-hidden rounded-xl bg-navy ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : i === 1 || i >= 4 ? "sm:col-span-2" : ""
              }`}
            >
              <Image
                src={image}
                alt={alt}
                fill
                sizes={i === 0 ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3
                  className={`border-l-4 border-gold pl-3 font-heading font-semibold uppercase ${
                    i === 0 ? "text-2xl sm:text-3xl" : "text-lg"
                  }`}
                >
                  {title}
                </h3>
                <p className="mt-1 pl-4 text-sm text-white/85">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 05 — campus life (dark band) */
export function CampusLife() {
  return (
    <section className="bg-navy py-16 text-white md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
          <div data-reveal>
            <Eyebrow number="10" dark>
              Student life
            </Eyebrow>
            <h2 className="heading-xl mt-5">Life at Pachamuthu</h2>
          </div>
          <p data-reveal className="text-[17px] leading-relaxed text-white/85">
            Life on campus runs well beyond the timetable. Competitions, ceremonies, lab sessions
            and study groups bring students from every college together.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {campusLife.map(({ image, alt, caption }, i) => (
            <li
              key={caption}
              data-reveal
              className={`relative h-48 overflow-hidden rounded-xl sm:h-64 ${i === 0 ? "col-span-2 lg:col-span-1" : ""} ${
                i === 3 ? "max-lg:hidden" : ""
              }`}
            >
              <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
              <span className="absolute bottom-3 left-3 rounded-md bg-white px-2 py-1 text-xs font-medium text-navy">
                {caption}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {colleges.slice(0, 3).map(({ id, fullName, summary }) => (
            <a key={id} data-reveal href={`/#${id}`} className="group block">
              <h3 className="font-heading text-xl font-semibold group-hover:text-gold">{fullName}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">{summary}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    group: "Admissions & programmes",
    items: [
      [
        "Which colleges are part of the group?",
        `${colleges.map((c) => c.fullName).join(", ")}, and Pachamuthu Padasala.`,
      ],
      [
        "How do I apply?",
        `Send an enquiry through the contact page, call admissions on ${site.phone}, or email ${site.admissionsEmail}. The admissions team will guide you through eligibility and the next steps.`,
      ],
      ["Are the colleges approved and affiliated?", `Yes. Our colleges are approved by or affiliated to: ${recognitions.join("; ")}.`],
    ],
  },
  {
    group: "Careers",
    items: [
      [
        "Do you help students find jobs?",
        "Yes. A placement cell supports students with training, internships and campus recruitment.",
      ],
    ],
  },
  {
    group: "Campus & visiting",
    items: [
      ["Where is the campus?", site.address + "."],
      ["Can I visit before applying?", `Yes. Call ${site.phone} to arrange a campus visit.`],
    ],
  },
];

/* 06 — FAQ, built on <details> so it works without JavaScript */
export function Faq() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-site gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
        <div data-reveal>
          <Eyebrow number="11">FAQ</Eyebrow>
          <h2 className="heading-xl mt-5 text-navy">Questions, answered</h2>
          <p className="mt-6 text-[17px] text-ink/80">
            Have a question that is not here?{" "}
            <a href="/contact" className="font-medium text-navy underline underline-offset-4">
              Contact us
            </a>
          </p>
        </div>
        <div className="space-y-10">
          {faqs.map(({ group, items }) => (
            <div key={group} data-reveal>
              <h3 className="border-b-2 border-navy pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                {group}
              </h3>
              {items.map(([q, a]) => (
                <details key={q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-navy/40 transition-transform group-open:rotate-180">
                      <ChevronDown aria-hidden="true" className="size-4" />
                    </span>
                  </summary>
                  <p className="pb-5 text-[16px] leading-relaxed text-ink/80">{a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Admissions band: gold, four action cards */
export function AdmissionsBand() {
  const cards = [
    {
      icon: Compass,
      title: "Explore",
      body: <p>Six colleges and more than 30 programmes on one campus.</p>,
      cta: ["Find your college", "/#colleges"],
    },
    {
      icon: PencilLine,
      title: "Apply",
      featured: true,
      body: (
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">Admissions 2026</p>
          <p className="mt-2">Send an enquiry and our admissions team will call you back.</p>
        </>
      ),
      cta: ["Enquire now", "/contact"],
    },
    {
      icon: MapPin,
      title: "Visit",
      body: <p>{site.address}</p>,
      cta: ["Get directions", "https://www.google.com/maps/search/?api=1&query=Pachamuthu+College+Dharmapuri"],
    },
    {
      icon: Phone,
      title: "Ask",
      body: (
        <dl className="space-y-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em]">Admissions</dt>
            <dd>
              <a href={site.phoneHref} className="font-medium underline underline-offset-4">{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em]">Email</dt>
            <dd>
              <a href={`mailto:${site.admissionsEmail}`} className="font-medium break-all underline underline-offset-4">
                {site.admissionsEmail}
              </a>
            </dd>
          </div>
        </dl>
      ),
      cta: ["Contact us", "/contact"],
    },
  ];

  return (
    <section className="bg-gold py-16 text-navy-deep md:py-24">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14">
          <div data-reveal>
            <p className="eyebrow">Admissions 2026</p>
            <h2 className="heading-xl mt-5">Admissions for 2026 are open.</h2>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed">
              Ask the admissions team, or come and see the campus for yourself.
            </p>
          </div>
          <div data-reveal className="relative aspect-[16/9] overflow-hidden rounded-xl">
            <Image
              src="/college-slide-3.webp"
              alt="Pachamuthu College of Nursing building"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, body, cta, featured }) => (
            <div
              key={title}
              data-reveal
              className={`flex flex-col rounded-xl p-6 ${featured ? "bg-navy text-white" : "bg-white text-navy-deep"}`}
            >
              <span
                className={`flex size-10 items-center justify-center rounded-full ${
                  featured ? "bg-gold text-navy-deep" : "bg-ice text-navy"
                }`}
              >
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-semibold">{title}</h3>
              <div className={`mt-2 mb-6 text-[15px] leading-relaxed ${featured ? "text-white/85" : "text-ink/80"}`}>
                {body}
              </div>
              <PillLink
                href={cta[1]}
                variant={featured ? "gold" : "outline"}
                className="mt-auto self-start"
                {...(cta[1].startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {cta[0]}
              </PillLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
