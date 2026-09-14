import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section
      id="home"
      className="on-dark bg-brand-gradient relative flex min-h-[78vh] items-center overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-20"
    >
      {/* Backdrop extends above the section so the blobs also sit behind the
          (transparent, sticky) navbar. The navbar's z-50 keeps it painted on top. */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-32 bottom-0 overflow-hidden bg-transparent"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-[18%] h-[34rem] w-[34rem] -translate-x-[85%] animate-blob-a rounded-full bg-primary opacity-20 blur-[100px]" />
        <div className="absolute left-1/2 top-[10%] h-[30rem] w-[30rem] -translate-x-[5%] animate-blob-b rounded-full bg-secondary opacity-20 blur-[100px]" />
        <div className="absolute left-1/2 top-[52%] h-[26rem] w-[26rem] -translate-x-1/2 animate-blob-c rounded-full bg-primary opacity-20 blur-[100px]" />
      </div>

      <span className="ring-motif -bottom-44 -right-40 h-96 w-96 opacity-90" aria-hidden="true" />
      <span className="ring-motif -left-28 top-28 hidden h-36 w-36 sm:block" aria-hidden="true" />

      <div className="container-px relative z-10 mx-auto w-full max-w-4xl text-center">
        <h1 className="hero-rise text-balance font-sans text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
          Transforming <span className="hl-word">Businesses</span> with Software &amp; Digital
          Innovation
        </h1>

        <p
          className="hero-rise mx-auto mt-7 max-w-[600px] text-pretty text-lg leading-relaxed text-ondark sm:text-xl sm:leading-relaxed"
          style={{ animationDelay: "0.1s" }}
        >
          We formulate strategies and harness innovation to help your business lead in the
          digital era.
        </p>

        <div
          className="hero-rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "0.2s" }}
        >
          <Link to="/booking" className="btn-hero">
            Book a Free Consultation
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/case-studies" className="btn-hero-secondary">
            See Our Work
          </Link>
        </div>

        <div className="hero-rise mt-14" style={{ animationDelay: "0.3s" }}>
          <HeroStats />
        </div>
      </div>
    </section>
  );
}
