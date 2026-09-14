import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import Process from "../components/sections/Process";
import CTA from "../components/sections/CTA";

export default function ProcessPage() {
  return (
    <main>
      <Seo
        title="Our Process"
        description="How WikTech Solution runs an engagement, from discovery through launch and ongoing optimisation."
        path="/process"
      />
      <PageHero
        eyebrow="How We Work"
        title="A smarter way to grow."
        description="Four deliberate stages that turn an unclear brief into compounding, measurable growth."
        image="/backgrounds/process.jpg"
        crumb="Our Process"
      />
      <Process hideHeader />
      <CTA />
    </main>
  );
}
