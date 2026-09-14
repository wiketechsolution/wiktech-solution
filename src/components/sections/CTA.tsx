import { Link } from "react-router-dom";
import { ArrowUpRight, ClipboardCheck } from "lucide-react";
import Reveal from "../ui/Reveal";

export default function CTA() {
  return (
    <Reveal>
      <section className="on-dark bg-brand-gradient relative overflow-hidden py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src="/backgrounds/process.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy/90 to-navy/95" />
        </div>
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-float rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 animate-float rounded-full bg-white/10 blur-3xl"
          style={{ animationDelay: "1.5s" }}
          aria-hidden="true"
        />

        <div className="container-px relative z-10 mx-auto max-w-8xl text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Ready to turn your marketing into a growth engine?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-ondark sm:text-lg">
            Let's find the opportunities hiding inside your marketing and build a strategy around them.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/booking"
              className="btn bg-primary text-navy hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0"
            >
              Book a Free Strategy Call
              <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/marketing-audit"
              className="btn border border-white/40 text-white hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
            >
              Get a Free Marketing Audit
              <ClipboardCheck size={16} />
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
