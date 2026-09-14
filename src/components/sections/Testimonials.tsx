import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import StarRating from "../ui/StarRating";
import { testimonials } from "../../data/testimonials";

export default function Testimonials() {
  return (
    <section className="section on-lavender bg-secondary">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader eyebrow="Testimonials" title="Businesses grow. Clients notice." />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 100} className={i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <figure className="card flex h-full flex-col p-7">
                <StarRating rating={t.rating} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ondark">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-2 text-sm font-semibold text-primary">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-ondark">
                      {t.position}, {t.company}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-8 max-w-xl text-center text-xs text-ondark">
            Testimonials shown are demo/representative examples. Replace with verified client testimonials
            before publishing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
