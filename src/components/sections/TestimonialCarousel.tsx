import { useCallback, useRef } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import SectionHeader from "../ui/Section";
import StarRating from "../ui/StarRating";
import { testimonials } from "../../data/testimonials";

/**
 * Testimonial carousel (spec 5.10, matching the mockup): a scroll-snapping
 * track with arrow controls.
 *
 * Built on native scrolling rather than a slider library, so it stays swipeable
 * on touch, keyboard-scrollable, and needs no JavaScript to be readable. The
 * arrows move by exactly one card.
 */
export default function TestimonialCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollByCard = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  }, []);

  return (
    <section className="section on-lavender bg-secondary relative overflow-hidden">
      <span className="ring-motif -right-24 -top-28 h-60 w-60" aria-hidden="true" />
      <div className="container-px relative mx-auto max-w-8xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Testimonials"
            title="What our clients say about us"
            align="left"
            divider={false}
          />
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous testimonial"
              className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-white/70 text-white transition-colors hover:bg-white hover:text-secondary"
            >
              <ArrowLeft size={19} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next testimonial"
              className="grid h-12 w-12 place-items-center rounded-full border-[1.5px] border-white/70 text-white transition-colors hover:bg-white hover:text-secondary"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
          tabIndex={0}
          aria-label="Client testimonials"
        >
          {testimonials.map((t) => (
            <li
              key={t.id}
              className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl bg-navy-2 p-7 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
            >
              <Quote size={30} className="text-primary" aria-hidden="true" />
              <StarRating rating={t.rating} />
              <p className="mt-4 flex-1 leading-relaxed">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-primary">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs">
                    {t.position}, {t.company}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-xs">
          Testimonials shown are demo/representative examples. Replace with verified client
          testimonials before publishing.
        </p>
      </div>
    </section>
  );
}
