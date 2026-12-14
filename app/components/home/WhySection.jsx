import Image from "next/image";
import { Award, BookOpen, Building2, GraduationCap } from "lucide-react";
import { figures } from "@/lib/home";
import { Eyebrow, PillLink } from "./ui";

function Photo({ src, alt, className = "" }) {
  return (
    <div data-reveal className={`relative overflow-hidden rounded-xl bg-ice ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
    </div>
  );
}

function Figure({ icon: Icon, value, label, tone, className = "" }) {
  return (
    <div data-reveal className={`flex flex-col justify-between rounded-xl p-4 sm:p-5 ${tone} ${className}`}>
      <Icon aria-hidden="true" className="size-7" strokeWidth={1.6} />
      <div className="mt-4">
        <p className="font-heading text-3xl font-semibold leading-none tracking-tight xl:text-4xl">{value}</p>
        <p className="mt-2 text-sm font-medium">{label}</p>
      </div>
    </div>
  );
}

export default function WhySection() {
  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-site gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
        <div data-reveal>
          <Eyebrow number="01">Why Pachamuthu</Eyebrow>
          <h2 className="heading-xl mt-5 text-navy">
            Caring teachers. Learning by doing. A campus for every calling.
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-ink/80">
            At Pachamuthu Group of Institutions we are not just preparing students for the future;
            we are shaping it. Arts and science, pharmacy, nursing, physiotherapy and teacher
            education share one campus in Dharmapuri.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/80">
            Our goal is to help young people become changemakers, leaders and pioneers in their
            fields, guided by strong values and a global perspective.
          </p>

          {/* <div className="mt-8 rounded-lg border-l-4 border-navy bg-mist p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
              Approved & affiliated
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {recognitions.map((r) => (
                <li key={r} className="rounded-full bg-white px-3 py-1 text-sm ring-1 ring-line">
                  {r}
                </li>
              ))}
            </ul>
          </div> */}

          <PillLink href="/about" className="mt-8">
            About Pachamuthu
          </PillLink>
        </div>

        {/* Photo and figure tiles: a 3 x 3 square on larger screens */}
        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:aspect-square sm:auto-rows-auto sm:grid-cols-3 sm:grid-rows-3 sm:mx-auto sm:w-full sm:max-w-xl lg:max-w-none lg:self-center">
          <Figure
            icon={GraduationCap}
            value={figures.graduates}
            label="Graduates now in work"
            tone="bg-navy text-white [&_svg]:text-gold"
          />
          <Photo
            src="/about-image-4.webp"
            alt="Nursing students being welcomed at a campus ceremony"
            className="sm:col-span-2"
          />
          <Photo
            src="/college-slide-1.webp"
            alt="Red-brick college building and garden"
            className="col-span-2"
          />
          <Figure icon={Award} value={figures.years} label="Years of history" tone="bg-ice text-navy" />
          <Figure
            icon={BookOpen}
            value={figures.programmes}
            label="Programmes offered"
            tone="bg-gold text-navy-deep"
          />
          <Photo src="/college-5.webp" alt="Student studying an anatomical model" />
          <Figure icon={Building2} value={figures.campuses} label="Campus locations" tone="bg-sand text-navy" />
        </div>
      </div>
    </section>
  );
}
