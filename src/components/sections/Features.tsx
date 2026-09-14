import { Link } from "react-router-dom";
import { ArrowUpRight, Rocket, Search, MonitorSmartphone, LucideIcon } from "lucide-react";
import Reveal from "../ui/Reveal";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Rocket,
    title: "Performance Marketing",
    description:
      "Data-driven ad campaigns across Google and social platforms that turn ad spend into measurable leads and sales.",
  },
  {
    icon: Search,
    title: "SEO & Organic Growth",
    description:
      "Rank higher, get found faster. We optimize your site and content to bring in consistent, high-intent traffic month after month.",
  },
  {
    icon: MonitorSmartphone,
    title: "Conversion-Focused Web Design",
    description:
      "Websites built not just to look good, but to guide visitors toward booking a call, filling a form, or making a purchase.",
  },
];

/* Placeholder brands. Each carries a real brand colour so the grayscale-to-colour hover has something to reveal.
   Swap a `mark` for an <img src="/clients/name.svg" /> when real logos land. */
const clients = [
  {
    name: "NOVA",
    color: "#8FCFD2",
    mark: <circle cx="10" cy="10" r="7" />,
  },
  {
    name: "UrbanNest",
    color: "#A7D6D8",
    mark: <path d="M10 3 17 10 10 17 3 10Z" />,
  },
  {
    name: "Bloom",
    color: "#C3C4DE",
    mark: <path d="M10 3a5 5 0 0 1 0 14 5 5 0 0 1 0-14ZM3 10h14" />,
  },
  {
    name: "FinEdge",
    color: "#6DB4B8",
    mark: <path d="M3 15 8 8l4 4 5-7" />,
  },
  {
    name: "LuxeFit",
    color: "#9B9CC4",
    mark: <rect x="3.5" y="3.5" width="13" height="13" rx="4" />,
  },
  {
    name: "Foodly",
    color: "#8FCFD2",
    mark: <path d="M10 2.5 17.5 7v6L10 17.5 2.5 13V7Z" />,
  },
];

export default function Features() {
  return (
    <section className="section bg-navy-2">
      <div className="container-px mx-auto max-w-8xl">
        {/* This section is visually heading-less; the outline still needs one so
            the cards below do not jump from h1 to h3. */}
        <h2 className="sr-only">What we do</h2>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {features.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="flex h-full flex-col">
                <Icon size={40} strokeWidth={1.5} className="text-white" aria-hidden="true" />
                <h3 className="mt-6 font-sans text-xl font-bold tracking-[-0.01em] text-white">
                  {title}
                </h3>
                <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-ondark">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <div className="mt-20 border-t border-white/10 pt-14">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-ondark">
              Trusted by
            </p>

            <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:justify-between sm:gap-x-6">
              {clients.map(({ name, color, mark }) => (
                <li
                  key={name}
                  className="flex items-center gap-2.5 opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                  style={{ color }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    {mark}
                  </svg>
                  <span className="whitespace-nowrap text-lg font-extrabold tracking-tight">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-16 flex justify-center">
            <Link to="/booking" className="btn-hero">
              Book a Free Consultation
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
