import PageHero from "../components/ui/PageHero";
import CaseStudyArchive from "../components/sections/CaseStudyArchive";
import Seo from "../components/ui/Seo";
import CTA from "../components/sections/CTA";

export default function CaseStudiesPage() {
  return (
    <main>
      <Seo
        title="Case Studies"
        description="A closer look at how WikTech Solution approaches growth challenges across different industries, with the results of each engagement."
        path="/case-studies"
      />
      <PageHero
        eyebrow="Our Work"
        title="Real strategies. Real growth."
        description="A closer look at how we approach challenges across different industries."
        image="/backgrounds/case-studies.jpg"
        crumb="Case Studies"
      />
      <CaseStudyArchive />
      <CTA />
    </main>
  );
}
