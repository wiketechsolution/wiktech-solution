import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import FAQ from "../components/sections/FAQ";
import CTA from "../components/sections/CTA";

export default function FaqPage() {
  return (
    <main>
      <Seo
        title="FAQ"
        description="Answers to the questions businesses ask us most about marketing, design and development."
        path="/faq"
      />
      <PageHero
        eyebrow="Common Questions"
        title="Questions, answered."
        description="The things businesses ask us most before starting a project."
        image="/backgrounds/faq.jpg"
        crumb="FAQ"
      />
      <FAQ hideHeader />
      <CTA />
    </main>
  );
}
