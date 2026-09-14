import { useState } from "react";
import { Play } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import ContentNeeded from "../ui/ContentNeeded";
import { SHOW_PLACEHOLDERS } from "../../lib/contentFlags";

export interface VideoTestimonial {
  id: string;
  /** Client name and role, exactly as they agreed to be credited. */
  name: string;
  role: string;
  /** Poster frame and video file, both from /public. */
  poster: string;
  src: string;
}

/**
 * Video testimonials (spec 5.7): a poster frame with a play button that swaps
 * in the real <video> on click, so nothing downloads until asked for.
 *
 * A testimonial is a claim by a named client, so none are invented — with no
 * videos supplied the section says what it needs instead.
 */
export default function VideoTestimonials({ videos = [] }: { videos?: VideoTestimonial[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  if (videos.length === 0 && !SHOW_PLACEHOLDERS) return null;

  return (
    <section className="section bg-navy">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Happy clients"
          title="Hear it from our clients"
          description="Business owners talking about what changed after working with us."
        />

        <div className="mt-14">
          {videos.length === 0 ? (
            <div className="mx-auto max-w-2xl">
              <ContentNeeded
                label="client video testimonials"
                detail="Each needs a video file, a poster image, and the client's name and role as they agreed to be credited. Put the files in /public/testimonials and pass them to this section."
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, i) => (
                <Reveal key={video.id} delay={(i % 3) * 90}>
                  <figure className="card overflow-hidden">
                    <div className="relative h-64 bg-navy-2">
                      {playing === video.id ? (
                        <video
                          src={video.src}
                          poster={video.poster}
                          controls
                          autoPlay
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <>
                          <img
                            src={video.poster}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => setPlaying(video.id)}
                            aria-label={`Play testimonial from ${video.name}`}
                            className="absolute inset-0 grid place-items-center bg-navy/40 transition-colors hover:bg-navy/25"
                          >
                            <span className="grid h-16 w-16 place-items-center rounded-full bg-primary text-navy shadow-[0_0_0_10px_rgb(var(--color-primary)/0.25)]">
                              <Play size={24} fill="currentColor" />
                            </span>
                          </button>
                        </>
                      )}
                    </div>
                    <figcaption className="p-5">
                      <p className="font-bold text-white">{video.name}</p>
                      <p className="text-sm text-ondark">{video.role}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
