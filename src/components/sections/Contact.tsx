import { FormEvent, ReactNode, useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import { isRequired, isValidEmail, isValidPhone, isValidUrl } from "../../lib/validation";
import { ContactSubmission, SubmitState } from "../../types";
import { CONTACT } from "../../data/constants";
import { services } from "../../data/services";
import { submitToApi } from "../../lib/api";

type FormState = Omit<ContactSubmission, "submissionDate">;

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  website: "",
  servicesNeeded: "",
  budget: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitState>("idle");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!isRequired(form.name)) next.name = "Please enter your name.";
    if (!isValidEmail(form.email)) next.email = "Please enter a valid email address.";
    if (!isValidPhone(form.phone)) next.phone = "Please enter a valid phone/WhatsApp number.";
    if (!isRequired(form.company)) next.company = "Please enter your company name.";
    if (!isValidUrl(form.website ?? "")) next.website = "Please enter a valid website URL.";
    if (!isRequired(form.servicesNeeded)) next.servicesNeeded = "Please select a service.";
    if (!isRequired(form.message)) next.message = "Please tell us a bit about your project.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    const payload: ContactSubmission = { ...form, submissionDate: new Date().toISOString() };

    try {
      await submitToApi("contact", payload);
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section bg-ink-950/40">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Contact"
          title="Let's talk about growing your business."
          description="Tell us a bit about your business and goals — a strategist will follow up personally."
        />

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="card flex h-full flex-col justify-between p-8">
              <div>
                <h3 className="text-lg font-bold text-white">Get in touch</h3>
                <p className="mt-2 text-sm text-white/55">
                  Prefer a direct conversation? Reach us through any of the channels below.
                </p>

                <ul className="mt-8 space-y-5">
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                      <Mail size={17} />
                    </span>
                    <div>
                      <p className="text-xs text-white/40">Email</p>
                      <a href={`mailto:${CONTACT.email}`} className="text-sm font-medium text-white hover:text-accent-300">
                        {CONTACT.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                      <Phone size={17} />
                    </span>
                    <div>
                      <p className="text-xs text-white/40">Phone / WhatsApp</p>
                      <p className="text-sm font-medium text-white">{CONTACT.phoneDisplay}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                      <MapPin size={17} />
                    </span>
                    <div>
                      <p className="text-xs text-white/40">Location</p>
                      <p className="text-sm font-medium text-white">{CONTACT.location}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card p-8">
              {status === "success" ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <CheckCircle2 size={48} className="text-mint-500" />
                  <h3 className="mt-5 text-xl font-bold text-white">Inquiry sent successfully.</h3>
                  <p className="mt-2 max-w-sm text-sm text-white/60">
                    Thanks for reaching out — our team will get back to you within 1 business day.
                  </p>
                  <button onClick={() => setStatus("idle")} className="btn-secondary mt-6">
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {status === "error" && (
                    <p role="alert" className="mb-5 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                      We couldn't send your inquiry. Please try again or contact us directly.
                    </p>
                  )}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field label="Name" error={errors.name}>
                      <input className="field" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input type="email" className="field" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@business.com" />
                    </Field>
                    <Field label="Phone / WhatsApp" error={errors.phone}>
                      <input className="field" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+92 300 1234567" />
                    </Field>
                    <Field label="Company" error={errors.company}>
                      <input className="field" value={form.company} onChange={(e) => update("company", e.target.value)} placeholder="Company name" />
                    </Field>
                    <Field label="Website" error={errors.website}>
                      <input className="field" value={form.website} onChange={(e) => update("website", e.target.value)} placeholder="www.yourbusiness.com" />
                    </Field>
                    <Field label="Services Needed" error={errors.servicesNeeded}>
                      <select className="field" value={form.servicesNeeded} onChange={(e) => update("servicesNeeded", e.target.value)}>
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Monthly Marketing Budget" className="sm:col-span-2">
                      <input className="field" value={form.budget} onChange={(e) => update("budget", e.target.value)} placeholder="e.g. $1,500 – $5,000" />
                    </Field>
                    <Field label="Message" error={errors.message} className="sm:col-span-2">
                      <textarea
                        className="field min-h-[110px] resize-none"
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        placeholder="Tell us about your business and goals"
                      />
                    </Field>
                  </div>

                  <button type="submit" disabled={status === "submitting"} className="btn-primary mt-7 w-full sm:w-auto">
                    {status === "submitting" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Inquiry"
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="field-label">{label}</label>
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
