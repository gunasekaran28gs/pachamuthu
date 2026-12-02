import { Users, Target, Trophy, Lightbulb } from "lucide-react";

import WhyChooseUsAnimation from "./../animation/WhyChooseUsAnimation";

const defaultFeatures = [
  {
    title: "Expert Faculty",
    description:
      "Experienced educators and world-class infrastructure designed for modern engineering learning.",
    icon: Users,
  },
  {
    title: "Industry Aligned",
    description:
      "Strategic curriculum that bridges the gap between academics and professional industry needs.",
    icon: Target,
  },
  {
    title: "Career Support",
    description:
      "Strong placement ecosystem with a legacy of success across top-tier global industries.",
    icon: Trophy,
  },
  {
    title: "Innovation Focus",
    description:
      "Empowering students through research and innovation for tomorrow's technological challenges.",
    icon: Lightbulb,
  },
];

export default function WhyChooseUs({
  title = "Why Study With Us?",
  subtitle = "Excellence defined through infrastructure, innovation, and outcome-based education.",
  features = defaultFeatures,
}) {
  return (
    <section id="placements" className="w-full bg-white py-12 md:py-16">
      <WhyChooseUsAnimation className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8">
        <div
          data-anim="header"
          className="flex flex-col gap-3 pb-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        >
          <h2 className="section-title shrink-0">{title}</h2>
          <p className="max-w-xl text-[17px] leading-relaxed lg:text-right">{subtitle}</p>
        </div>
        <div data-anim="bar" aria-hidden="true" className="h-px origin-left bg-charcoal/25" />

        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {features.map(({ title, description, icon: Icon }) => (
            <div key={title} data-anim="card">
              <div data-anim="icon" className="w-fit text-gold">
                <Icon aria-hidden="true" className="size-8" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-xl text-burgundy">{title}</h3>
              <p className="mt-2 text-base leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </WhyChooseUsAnimation>
    </section>
  );
}
