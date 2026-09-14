import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionDivider from "./SectionDivider";
import { useParallax } from "../../hooks/useParallax";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  theme?: "dark" | "light";
  /** Hairline rule marking the top of the section. */
  divider?: boolean;
  children?: ReactNode;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "dark",
  divider = true,
}: Omit<SectionProps, "id" | "children" | "className">) {
  const titleColor = theme === "light" ? "text-white" : "text-white";
  const descColor = theme === "light" ? "text-ondark" : "text-ondark";
  const eyebrowColor = theme === "light" ? "text-primary" : "text-primary";
  const arrowColor = theme === "light" ? "text-primary" : "text-primary";

  // Drifts the whole header block against the scroll. Applied to the wrapper
  // rather than the heading: moving the heading alone slid it into the
  // description, which sits only 20px below it.
  const titleRef = useParallax<HTMLDivElement>();

  return (
    <div
      ref={titleRef}
      className={`mx-auto max-w-3xl will-change-transform ${align === "center" ? "text-center" : "text-left mx-0"}`}
    >
      {divider && <SectionDivider className="mb-12" />}
      {eyebrow && (
        <Reveal>
          <span
            className={`inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] ${eyebrowColor} ${
              align === "center" ? "justify-center" : ""
            }`}
          >
            <ArrowRight size={14} className={`shrink-0 ${arrowColor}`} />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2 className={`mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl ${titleColor}`}>
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <p className={`mt-5 text-base leading-relaxed sm:text-lg ${descColor}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
