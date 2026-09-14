import Seo from "../components/ui/Seo";
import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import OurServices from "../components/sections/OurServices";
import Results from "../components/sections/Results";
import Process from "../components/sections/Process";
import CaseStudyTabs from "../components/sections/CaseStudyTabs";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import VideoTestimonials from "../components/sections/VideoTestimonials";
import TechStackTabs from "../components/sections/TechStackTabs";
import AwardsBlock from "../components/sections/AwardsBlock";
import TestimonialCarousel from "../components/sections/TestimonialCarousel";
import Pricing from "../components/sections/Pricing";
import Blog from "../components/sections/Blog";
import LogoMarquee from "../components/sections/LogoMarquee";
import CTA from "../components/sections/CTA";
import { coreTechnologies } from "../data/technologies";

/** Homepage section order follows build spec 5.1 → 5.13. */
export default function Home() {
  return (
    <main>
      <Seo
        title="Digital Marketing, Design & Software Agency"
        description="WikTech Solution builds websites, apps and marketing campaigns that turn your brand story into leads, sales and loyal customers."
        path="/"
      />

      <Hero />
      <Features />
      <OurServices />
      <Results viewAllHref="/results" />
      <Process />
      <CaseStudyTabs />
      <WhyChooseUs />
      <VideoTestimonials />
      <TechStackTabs
        stack={coreTechnologies}
        eyebrow="Technologies"
        title="Our core technologies"
      />
      <AwardsBlock />
      <TestimonialCarousel />
      <Pricing />
      <Blog />
      <LogoMarquee heading="Brands that trust us" />
      <CTA />
    </main>
  );
}
