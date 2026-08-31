import Reveal from "../ui/Reveal";

const logos = ["NOVA", "UrbanNest", "Bloom", "FinEdge", "LuxeFit", "Foodly", "Vertex"];

export default function TrustBar() {
  const doubled = [...logos, ...logos];

  return (
    <section className="border-y border-white/5 bg-ink-950/40 py-10">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
          Helping businesses grow across industries
        </p>
      </Reveal>

      <div
        className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee items-center gap-16">
          {doubled.map((logo, i) => (
            <span
              key={`${logo}-${i}`}
              className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-white/25"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
      <span className="sr-only">Client brands: {logos.join(", ")}</span>
    </section>
  );
}
