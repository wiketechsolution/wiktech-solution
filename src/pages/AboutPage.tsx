import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import About from "../components/sections/About";
import CTA from "../components/sections/CTA";

export default function AboutPage() {
  return (
    <main>
      <Seo
        title="Who We Are"
        description="The team behind WikTech Solution, how we work, and what we care about."
        path="/about"
      />
      <PageHero
        eyebrow="About WikTech Solution"
        title="We're marketers, strategists, creatives, and growth obsessives."
        description="Strategy, creativity, technology, data, and performance marketing in a single growth system — built for businesses that want results, not just activity."
        image="/backgrounds/about.jpg"
        crumb="About"
      />
      <About hideHeader />
      <CTA />
    </main>
  );
}
