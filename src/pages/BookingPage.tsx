import Seo from "../components/ui/Seo";
import { FormEvent, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2, Clock, Loader2 } from "lucide-react";
import Reveal from "../components/ui/Reveal";
import Field from "../components/ui/Field";
import { isRequired, isValidEmail, isValidPhone } from "../lib/validation";
import { Booking, SubmitState } from "../types";
import { services } from "../data/services";
import { submitToApi } from "../lib/api";
import { focusFirstInvalid } from "../lib/formA11y";

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];

const steps = ["Service", "Date", "Time", "Details", "Confirm"];

type FormState = Omit<Booking, "submissionDate">;

const initialForm: FormState = {
  service: "",
  date: "",
  time: "",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

function minDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitState>("idle");

  const min = useMemo(() => minDate(), []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    // Drop this field's message as soon as it is edited.
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  }

  const formRef = useRef<HTMLFormElement>(null);

  function validateStep(current: number) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (current === 0 && !isRequired(form.service)) next.service = "Please select a service.";
    if (current === 1 && !isRequired(form.date)) next.date = "Please select a preferred date.";
    if (current === 2 && !isRequired(form.time)) next.time = "Please select an available time.";
    if (current === 3) {
      if (!isRequired(form.name)) next.name = "Please enter your name.";
      if (!isValidEmail(form.email)) next.email = "Please enter a valid email address.";
      if (!isValidPhone(form.phone)) next.phone = "Please enter a valid phone number.";
    }
    setErrors(next);
    return next;
  }

  function goNext() {
    const failures = validateStep(step);
    if (Object.keys(failures).length > 0) {
      // Send the user to the control that blocked them, rather than leaving
      // focus on a Next button that appears to have done nothing.
      focusFirstInvalid(formRef.current, failures);
      return;
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleConfirm(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    const payload: Booking = { ...form, submissionDate: new Date().toISOString() };

    try {
      await submitToApi("bookings", payload);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <main className="section min-h-[70vh]">
      <Seo
        title="Book a Strategy Call"
        description="Pick a time for a free strategy call with the WikTech Solution team."
        path="/booking"
      />

        <div className="container-px mx-auto max-w-lg text-center">
          <Reveal>
            <CheckCircle2 size={56} className="mx-auto text-primary" />
            <h1 className="mt-6 text-3xl font-extrabold text-white">Your call is booked.</h1>
            <p className="mt-3 text-ondark">
              We've reserved <span className="text-white">{form.time}</span> on{" "}
              <span className="text-white">{form.date}</span> for a{" "}
              <span className="text-white">{form.service}</span> strategy call. A confirmation will be
              sent to {form.email}.
            </p>
            <Link to="/" className="btn-primary mt-8 inline-flex">
              Back to Home
            </Link>
          </Reveal>
        </div>
      </main>
    );
  }

  return (
    <main className="section min-h-[80vh]">
      <Seo
        title="Book a Strategy Call"
        description="Pick a time for a free strategy call with the WikTech Solution team."
        path="/booking"
      />
      <div className="container-px mx-auto max-w-2xl">
        <Reveal>
          <span className="eyebrow">Book a Strategy Call</span>
          <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">
            Let's plan your <span className="text-gradient">next growth move.</span>
          </h1>
          <p className="mt-3 text-ondark">
            A free, no-obligation call with a WikTech Solution strategist to map out where the opportunity is.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <ol className="mt-10 flex items-center justify-between">
            {steps.map((label, i) => (
              <li key={label} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      i < step
                        ? "bg-primary text-navy"
                        : i === step
                        ? "bg-primary text-navy"
                        : "border border-white/10 text-ondark"
                    }`}
                  >
                    {i < step ? <Check size={14} /> : i + 1}
                  </span>
                  <span className={`hidden text-[11px] sm:block ${i === step ? "text-white" : "text-ondark"}`}>
                    {label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <span className={`mx-2 h-px flex-1 ${i < step ? "bg-primary" : "bg-navy-2"}`} />
                )}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={150}>
          {/* Polite live region: the failure notice and the confirmation that
              replaces this panel are both announced when they appear. */}
          <form ref={formRef} onSubmit={handleConfirm} className="card mt-8 p-8" noValidate aria-live="polite">
            {status === "error" && (
              <p role="alert" className="mb-5 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                We couldn't confirm your booking. Please try again or contact us directly.
              </p>
            )}
            {step === 0 && (
              <fieldset>
                <legend className="field-label mb-3">Select a service</legend>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[...services.map((s) => s.title), "General Strategy Call"].map((title) => (
                    <label
                      key={title}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition-colors ${
                        form.service === title
                          ? "border-primary/60 bg-navy-2 text-white"
                          : "border-white/10 bg-navy text-ondark hover:border-white/10"
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={title}
                        checked={form.service === title}
                        onChange={(e) => update("service", e.target.value)}
                        className="sr-only"
                        aria-invalid={errors.service ? true : undefined}
                        aria-describedby={errors.service ? "booking-service-error" : undefined}
                      />
                      {title}
                    </label>
                  ))}
                </div>
                {errors.service && (
                  <p id="booking-service-error" className="field-error">
                    {errors.service}
                  </p>
                )}
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <label className="field-label" htmlFor="booking-date">
                  <CalendarDays size={14} className="mr-1.5 inline" />
                  Select preferred date
                </label>
                <input
                  id="booking-date"
                  name="date"
                  type="date"
                  className="field"
                  min={min}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                  aria-invalid={errors.date ? true : undefined}
                  aria-describedby={errors.date ? "booking-date-error" : undefined}
                />
                {errors.date && (
                  <p id="booking-date-error" className="field-error">
                    {errors.date}
                  </p>
                )}
                <p className="mt-3 text-xs text-ondark">
                  Ready to connect to a live calendar (Calendly / Google Calendar) for real-time availability.
                </p>
              </div>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="field-label mb-3">
                  <Clock size={14} className="mr-1.5 inline" />
                  Select an available time
                </legend>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {timeSlots.map((slot) => (
                    <label
                      key={slot}
                      className={`cursor-pointer rounded-xl border px-2 py-2.5 text-center text-xs font-medium transition-colors sm:text-sm ${
                        form.time === slot
                          ? "border-primary/60 bg-navy-2 text-white"
                          : "border-white/10 bg-navy text-ondark hover:border-white/10"
                      }`}
                    >
                      <input
                        type="radio"
                        name="time"
                        value={slot}
                        checked={form.time === slot}
                        onChange={(e) => update("time", e.target.value)}
                        className="sr-only"
                        aria-invalid={errors.time ? true : undefined}
                        aria-describedby={errors.time ? "booking-time-error" : undefined}
                      />
                      {slot}
                    </label>
                  ))}
                </div>
                {errors.time && (
                  <p id="booking-time-error" className="field-error">
                    {errors.time}
                  </p>
                )}
              </fieldset>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Full Name" error={errors.name}>
                  <input name="name" className="field" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input type="email" name="email" className="field" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@business.com" />
                </Field>
                <Field label="Phone" error={errors.phone}>
                  <input name="phone" className="field" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+92 300 1234567" />
                </Field>
                <Field label="Notes (optional)" className="sm:col-span-2">
                  <textarea
                    name="notes"
                    className="field min-h-[90px] resize-none"
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    placeholder="Anything you'd like us to know before the call"
                  />
                </Field>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 className="text-lg font-bold text-white">Confirm your booking</h2>
                <dl className="mt-5 space-y-3 text-sm">
                  <SummaryRow label="Service" value={form.service} />
                  <SummaryRow label="Date" value={form.date} />
                  <SummaryRow label="Time" value={form.time} />
                  <SummaryRow label="Name" value={form.name} />
                  <SummaryRow label="Email" value={form.email} />
                  <SummaryRow label="Phone" value={form.phone} />
                </dl>
              </div>
            )}

            <div className="mt-8 flex items-center justify-between">
              {step > 0 ? (
                <button type="button" onClick={goBack} className="btn-ghost">
                  <ArrowLeft size={16} />
                  Back
                </button>
              ) : (
                <span />
              )}

              {step < steps.length - 1 ? (
                <button type="button" onClick={goNext} className="btn-primary">
                  Continue
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button type="submit" disabled={status === "submitting"} className="btn-primary">
                  {status === "submitting" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Confirming...
                    </>
                  ) : (
                    "Confirm Booking"
                  )}
                </button>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </main>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 pb-3">
      <dt className="text-ondark">{label}</dt>
      <dd className="font-medium text-white">{value || "—"}</dd>
    </div>
  );
}
