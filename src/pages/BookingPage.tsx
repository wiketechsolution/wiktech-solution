import { FormEvent, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Check, CheckCircle2, Clock, Loader2 } from "lucide-react";
import Reveal from "../components/ui/Reveal";
import { isRequired, isValidEmail, isValidPhone } from "../lib/validation";
import { Booking, SubmitState } from "../types";
import { services } from "../data/services";
import { submitToApi } from "../lib/api";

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
  }

  function validateStep(current: number): boolean {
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
    return Object.keys(next).length === 0;
  }

  function goNext() {
    if (!validateStep(step)) return;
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
        <div className="container-px mx-auto max-w-lg text-center">
          <Reveal>
            <CheckCircle2 size={56} className="mx-auto text-mint-500" />
            <h1 className="mt-6 text-3xl font-extrabold text-white">Your call is booked.</h1>
            <p className="mt-3 text-white/60">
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
      <div className="container-px mx-auto max-w-2xl">
        <Reveal>
          <span className="eyebrow">Book a Strategy Call</span>
          <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">
            Let's plan your <span className="text-gradient">next growth move.</span>
          </h1>
          <p className="mt-3 text-white/55">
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
                        ? "bg-mint-500 text-ink-950"
                        : i === step
                        ? "bg-accent-500 text-white"
                        : "border border-white/15 text-white/40"
                    }`}
                  >
                    {i < step ? <Check size={14} /> : i + 1}
                  </span>
                  <span className={`hidden text-[11px] sm:block ${i === step ? "text-white" : "text-white/40"}`}>
                    {label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <span className={`mx-2 h-px flex-1 ${i < step ? "bg-mint-500" : "bg-white/10"}`} />
                )}
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={150}>
          <form onSubmit={handleConfirm} className="card mt-8 p-8" noValidate>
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
                          ? "border-accent-400/60 bg-accent-500/10 text-white"
                          : "border-white/10 bg-white/[0.03] text-white/65 hover:border-white/20"
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={title}
                        checked={form.service === title}
                        onChange={(e) => update("service", e.target.value)}
                        className="sr-only"
                      />
                      {title}
                    </label>
                  ))}
                </div>
                {errors.service && <p className="field-error">{errors.service}</p>}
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
                  type="date"
                  className="field"
                  min={min}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                />
                {errors.date && <p className="field-error">{errors.date}</p>}
                <p className="mt-3 text-xs text-white/40">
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
                          ? "border-accent-400/60 bg-accent-500/10 text-white"
                          : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/20"
                      }`}
                    >
                      <input
                        type="radio"
                        name="time"
                        value={slot}
                        checked={form.time === slot}
                        onChange={(e) => update("time", e.target.value)}
                        className="sr-only"
                      />
                      {slot}
                    </label>
                  ))}
                </div>
                {errors.time && <p className="field-error">{errors.time}</p>}
              </fieldset>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="field-label">Full Name</label>
                  <input className="field" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" />
                  {errors.name && <p className="field-error">{errors.name}</p>}
                </div>
                <div>
                  <label className="field-label">Email</label>
                  <input type="email" className="field" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@business.com" />
                  {errors.email && <p className="field-error">{errors.email}</p>}
                </div>
                <div>
                  <label className="field-label">Phone</label>
                  <input className="field" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+92 300 1234567" />
                  {errors.phone && <p className="field-error">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="field-label">Notes (optional)</label>
                  <textarea
                    className="field min-h-[90px] resize-none"
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    placeholder="Anything you'd like us to know before the call"
                  />
                </div>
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
      <dt className="text-white/45">{label}</dt>
      <dd className="font-medium text-white">{value || "—"}</dd>
    </div>
  );
}
