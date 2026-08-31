import { Link } from "react-router-dom";
import { ArrowUpRight, ClipboardCheck } from "lucide-react";
import Reveal from "../ui/Reveal";

export default function CTA() {
  return (
    <section className="section">
      <div className="container-px mx-auto max-w-8xl">
        <Reveal>
          <div className="card relative overflow-hidden px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-accent-600/30 via-transparent to-mint-500/20" />
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-float rounded-full bg-accent-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 animate-float rounded-full bg-mint-500/15 blur-3xl"
              style={{ animationDelay: "1.5s" }}
              aria-hidden="true"
            />

            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Ready to turn your marketing into a growth engine?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-white/60 sm:text-lg">
              Let's find the opportunities hiding inside your marketing and build a strategy around them.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/booking" className="btn-primary">
                Book a Free Strategy Call
                <ArrowUpRight size={16} />
              </Link>
              <Link to="/#audit" className="btn-secondary">
                Get a Free Marketing Audit
                <ClipboardCheck size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
