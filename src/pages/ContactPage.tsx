import Seo from "../components/ui/Seo";
import PageHero from "../components/ui/PageHero";
import Contact from "../components/sections/Contact";

export default function ContactPage() {
  return (
    <main>
      <Seo
        title="Contact Us"
        description="Talk to WikTech Solution about growing your business online."
        path="/contact"
      />
      <PageHero
        eyebrow="Get In Touch"
        title="Let's talk about growing your business."
        description="Tell us a bit about your business and goals — a strategist will follow up personally."
        image="/backgrounds/contact.jpg"
        crumb="Contact"
      />
      <Contact hideHeader />
    </main>
  );
}
