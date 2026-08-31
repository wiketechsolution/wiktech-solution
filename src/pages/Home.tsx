import Hero from "../components/sections/Hero";
import TrustBar from "../components/sections/TrustBar";
import ProblemSection from "../components/sections/ProblemSection";
import Services from "../components/sections/Services";
import Process from "../components/sections/Process";
import Results from "../components/sections/Results";
import CaseStudies from "../components/sections/CaseStudies";
import ROICalculator from "../components/sections/ROICalculator";
import MarketingAudit from "../components/sections/MarketingAudit";
import Testimonials from "../components/sections/Testimonials";
import Industries from "../components/sections/Industries";
import Pricing from "../components/sections/Pricing";
import About from "../components/sections/About";
import FAQ from "../components/sections/FAQ";
import Blog from "../components/sections/Blog";
import CTA from "../components/sections/CTA";
import Contact from "../components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <ProblemSection />
      <Services />
      <Process />
      <Results />
      <CaseStudies />
      <ROICalculator />
      <MarketingAudit />
      <Testimonials />
      <Industries />
      <Pricing />
      <About />
      <FAQ />
      <Blog />
      <CTA />
      <Contact />
    </main>
  );
}
