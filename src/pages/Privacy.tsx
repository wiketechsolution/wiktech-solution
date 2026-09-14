import Seo from "../components/ui/Seo";
import { CONTACT } from "../data/constants";

const LAST_UPDATED = "August 31, 2026";

export default function Privacy() {
  return (
    <main className="section">
      <div className="container-px mx-auto max-w-3xl">
      <Seo
        title="Privacy Policy"
        description="How WikTech Solution collects, uses and protects the information you submit."
        path="/privacy"
      />
        <span className="eyebrow">Legal</span>
        <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-ondark">Last updated: {LAST_UPDATED}</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-ondark">
          <section>
            <h2 className="text-lg font-bold text-white">Introduction</h2>
            <p className="mt-2">
              WikTech Solution ("we", "us", "our") respects your privacy. This policy explains what
              information we collect when you visit this website or submit a form, how we use it, and the
              choices you have.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Information We Collect</h2>
            <p className="mt-2">
              When you submit a form on this website — including the marketing audit request, contact
              inquiry, or strategy call booking — we collect the details you provide, such as your name,
              email address, phone number, company name, website, and message content. We do not require
              you to create an account to browse this site.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">How We Use Your Information</h2>
            <p className="mt-2">
              We use submitted information to respond to your inquiry, schedule consultations, prepare the
              marketing audit or proposal you requested, and provide the services you ask us for. We do not
              sell or rent your personal information to third parties.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Cookies &amp; Analytics</h2>
            <p className="mt-2">
              This site may use essential cookies required for basic functionality and, where enabled,
              privacy-conscious analytics to understand aggregate traffic and improve the site. Analytics
              data is not used to individually identify visitors for advertising purposes.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Data Storage &amp; Retention</h2>
            <p className="mt-2">
              Form submissions are stored securely on our server and are only accessible to WikTech Solution
              staff who need them to follow up with you. We retain submission data only as long as needed to
              respond to your inquiry or fulfil a service engagement, after which it may be deleted or
              anonymized.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Data Sharing</h2>
            <p className="mt-2">
              We do not share your personal information with third parties except where necessary to deliver
              a service you've requested (for example, scheduling tools), to comply with the law, or to
              protect our legal rights.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Your Rights</h2>
            <p className="mt-2">
              You can request access to, correction of, or deletion of the personal information we hold
              about you at any time by contacting us using the details below.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Changes to This Policy</h2>
            <p className="mt-2">
              We may update this policy from time to time. Changes will be posted on this page with an
              updated revision date.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-white">Contact Us</h2>
            <p className="mt-2">
              For questions about this policy or your data, contact us at{" "}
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
