import PageHero from "../components/ui/PageHero";
import BlogArchive from "../components/sections/BlogArchive";
import Seo from "../components/ui/Seo";
import CTA from "../components/sections/CTA";

export default function BlogPage() {
  return (
    <main>
      <Seo
        title="Insight"
        description="Practical marketing, design and development insight from the WikTech Solution team."
        path="/blog"
      />
      <PageHero
        eyebrow="Resources"
        title="Growth insights worth your time."
        description="Practical marketing thinking from the team behind the campaigns."
        image="/backgrounds/blog.jpg"
        crumb="Blog"
      />
      <BlogArchive />
      <CTA />
    </main>
  );
}
