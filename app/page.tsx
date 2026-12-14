import HeroSlider from "./components/HeroSlider";
import Reveal from "./components/home/Reveal";
import WhySection from "./components/home/WhySection";
import CollegesTabs from "./components/home/CollegesTabs";
import { AdmissionsBand, CampusLife, Facilities, Faq, Strengths } from "./components/home/Sections";
import { Alumni, Journey, News, Placements, Research } from "./components/home/MoreSections";

export default function Home() {
  return (
    <main className="w-full flex-1">
      <HeroSlider />
      <Reveal>
        <WhySection />
        <Journey />
        <CollegesTabs />
        <Strengths />
        <Placements />
        <Research />
        <Facilities />
        <Alumni />
        <News />
        <CampusLife />
        <Faq />
        <AdmissionsBand />
      </Reveal>
    </main>
  );
}
