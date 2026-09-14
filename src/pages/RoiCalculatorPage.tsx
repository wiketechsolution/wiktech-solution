import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import ROICalculator from "../components/sections/ROICalculator";
import CTA from "../components/sections/CTA";

export default function RoiCalculatorPage() {
  return (
    <main>
      <Seo
        title="ROI Calculator"
        description="Estimate the leads, customers and revenue your marketing budget could generate."
        path="/roi-calculator"
      />
      <PageHero
        eyebrow="Plan Your Spend"
        title="How much could your marketing generate?"
        description="Plug in your numbers and see a projected outcome based on optimized targeting, funnel, and conversion improvements."
        image="/backgrounds/roi.jpg"
        crumb="ROI Calculator"
      />
      <ROICalculator hideHeader />
      <CTA />
    </main>
  );
}
