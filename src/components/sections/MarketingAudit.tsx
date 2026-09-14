import { FormEvent, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import Field from "../ui/Field";
import { isRequired, isValidEmail, isValidPhone, isValidUrl } from "../../lib/validation";
import { AuditRequest, SubmitState } from "../../types";
import { submitToApi } from "../../lib/api";
import { focusFirstInvalid } from "../../lib/formA11y";

const businessTypes = [
  "E-commerce",
  "Restaurant",
  "Real Estate",
  "Healthcare",
  "Beauty & Salon",
  "Education",
  "SaaS",
  "Professional Services",
  "Startup",
  "Other",
];

const budgets = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000 – $15,000", "$15,000+"];

type FormState = Omit<AuditRequest, "submissionDate">;

const initialForm: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  whatsapp: "",
  websiteUrl: "",
  businessType: "",
  monthlyBudget: "",
  biggestChallenge: "",
};

export default function MarketingAudit({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitState>("idle");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    // Clear this field's message as soon as it is edited, so `aria-invalid`
    // and the error text disappear together rather than lingering until submit.
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  }

  function collectErrors() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!isRequired(form.fullName)) next.fullName = "Please enter your full name.";
    if (!isRequired(form.businessName)) next.businessName = "Please enter your business name.";
    if (!isValidEmail(form.email)) next.email = "Please enter a valid email address.";
    if (!isValidPhone(form.whatsapp)) next.whatsapp = "Please enter a valid WhatsApp number.";
    if (!isValidUrl(form.websiteUrl)) next.websiteUrl = "Please enter a valid website URL.";
    if (!isRequired(form.businessType)) next.businessType = "Please select a business type.";
    if (!isRequired(form.monthlyBudget)) next.monthlyBudget = "Please select a budget range.";
    if (!isRequired(form.biggestChallenge)) next.biggestChallenge = "Tell us your biggest challenge.";
    return next;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const failures = collectErrors();
    setErrors(failures);
    if (Object.keys(failures).length > 0) {
      focusFirstInvalid(e.currentTarget as HTMLFormElement, failures);
      return;
    }

    setStatus("submitting");
    const payload: AuditRequest = { ...form, submissionDate: new Date().toISOString() };

    try {
      await submitToApi("audit", payload);
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="audit" className="section bg-navy-2">
      <div className="container-px mx-auto max-w-8xl">
                  {/* Keeps the page outline intact when the visible header is
              suppressed — without it the cards below jump from h1 to h3. */}
          {hideHeader && <h2 className="sr-only">Free Audit</h2>}

{!hideHeader && (
          <SectionHeader
            eyebrow="Free Audit"
            title="Get your free marketing growth audit."
            description="We'll review your website, social media presence, advertising strategy, SEO visibility, and conversion journey — and show you where you're leaving growth on the table."
          />
        )}

        <Reveal delay={120}>
          {/* A live region that persists across the swap, so both the success
              panel and the failure notice are announced when they appear. */}
          <div className="card mx-auto mt-14 max-w-3xl p-8 sm:p-10" aria-live="polite">
            {status === "success" ? (
              <div className="flex flex-col items-center py-8 text-center">
                <CheckCircle2 size={48} className="text-primary" />
                <h3 className="mt-5 text-xl font-bold text-white">Your audit request is in.</h3>
                <p className="mt-2 max-w-sm text-sm text-ondark">
                  A strategist will review your details and reach out within 1 business day with your
                  growth audit findings.
                </p>
                <button onClick={() => setStatus("idle")} className="btn-secondary mt-6">
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {status === "error" && (
                  <p role="alert" className="mb-5 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                    We couldn't submit your request. Please try again or contact us directly.
                  </p>
                )}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Full Name" error={errors.fullName}>
                    <input name="fullName"
                      className="field"
                      value={form.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Business Name" error={errors.businessName}>
                    <input name="businessName"
                      className="field"
                      value={form.businessName}
                      onChange={(e) => update("businessName", e.target.value)}
                      placeholder="Your business"
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input name="email"
                      type="email"
                      className="field"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="you@business.com"
                    />
                  </Field>
                  <Field label="WhatsApp Number" error={errors.whatsapp}>
                    <input name="whatsapp"
                      className="field"
                      value={form.whatsapp}
                      onChange={(e) => update("whatsapp", e.target.value)}
                      placeholder="+92 300 1234567"
                    />
                  </Field>
                  <Field label="Website URL" error={errors.websiteUrl}>
                    <input name="websiteUrl"
                      className="field"
                      value={form.websiteUrl}
                      onChange={(e) => update("websiteUrl", e.target.value)}
                      placeholder="www.yourbusiness.com"
                    />
                  </Field>
                  <Field label="Business Type" error={errors.businessType}>
                    <select name="businessType"
                      className="field"
                      value={form.businessType}
                      onChange={(e) => update("businessType", e.target.value)}
                    >
                      <option value="">Select business type</option>
                      {businessTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Monthly Marketing Budget" error={errors.monthlyBudget}>
                    <select name="monthlyBudget"
                      className="field"
                      value={form.monthlyBudget}
                      onChange={(e) => update("monthlyBudget", e.target.value)}
                    >
                      <option value="">Select budget range</option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Biggest Marketing Challenge" error={errors.biggestChallenge} className="sm:col-span-2">
                    <textarea name="biggestChallenge"
                      className="field min-h-[100px] resize-none"
                      value={form.biggestChallenge}
                      onChange={(e) => update("biggestChallenge", e.target.value)}
                      placeholder="What's holding your marketing back right now?"
                    />
                  </Field>
                </div>

                <button type="submit" disabled={status === "submitting"} className="btn-primary mt-7 w-full sm:w-auto">
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Get My Free Audit"
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

