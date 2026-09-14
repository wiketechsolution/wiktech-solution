import Seo from "../components/ui/Seo";
import { CONTACT } from "../data/constants";

const LAST_UPDATED = "August 31, 2026";

export default function Terms() {
  return (
    <main className="section">
      <div className="container-px mx-auto max-w-3xl">
      <Seo
        title="Terms of Service"
        description="The terms that apply when you use the WikTech Solution website and services."
        path="/terms"
      />
        <span className="eyebrow">Legal</span>
        <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-ondark">Last updated: {LAST_UPDATED}</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-ondark">
          <section>
            <h2 className="text-lg font-bold text-white">Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing or using this website, you agree to these Terms of Service. If you do not agree,
              please do not use this site.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Use of This Website</h2>
            <p className="mt-2">
              This website and its content are provided by WikTech Solution for the purpose of informing
              visitors about our services and enabling them to request consultations, audits, or bookings.
              You agree to use this site only for lawful purposes and not to submit false or misleading
              information through our forms.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Intellectual Property</h2>
            <p className="mt-2">
              All content on this website — including text, graphics, logos, and case study material — is
              the property of WikTech Solution unless otherwise credited, and may not be reproduced without
              our permission.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Representative Results</h2>
            <p className="mt-2">
              Statistics, case studies, and testimonials shown on this website are for illustrative purposes.
              Past results do not guarantee future performance, and individual results vary based on
              industry, budget, and market conditions.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Service Engagements</h2>
            <p className="mt-2">
              Submitting a form, booking a call, or requesting an audit does not create a service agreement.
              Any services purchased from WikTech Solution are governed by a separate signed agreement
              outlining scope, deliverables, pricing, and timelines.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Limitation of Liability</h2>
            <p className="mt-2">
              This website and its content are provided "as is" without warranties of any kind. WikTech
              Solution is not liable for any indirect or consequential loss arising from your use of this
              site.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Governing Law</h2>
            <p className="mt-2">
              These terms are governed by the laws of Pakistan, without regard to conflict of law principles.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Changes to These Terms</h2>
            <p className="mt-2">
              We may update these terms from time to time. Continued use of this site after changes are
              posted constitutes acceptance of the updated terms.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Contact Us</h2>
            <p className="mt-2">
              For questions about these terms, contact us at{" "}
              <a href={`mailto:${CONTACT.email}`} className="inline-block py-1 text-primary hover:underline">
                {CONTACT.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
