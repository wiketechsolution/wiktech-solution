import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import Services from "../components/sections/Services";
import CTA from "../components/sections/CTA";

export default function ServicesPage() {
  return (
    <main>
      <Seo
        title="Services"
        description="Performance marketing, SEO, branding, web design and software services from WikTech Solution."
        path="/services"
      />
      <PageHero
        eyebrow="What We Do"
        title="Everything you need to grow online."
        description="A complete growth stack — strategy, creative, media, and technology — working together instead of in silos."
        image="/backgrounds/services.jpg"
        crumb="Services"
      />
      <Services hideHeader />
      <CTA />
    </main>
  );
}
