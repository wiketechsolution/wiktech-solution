import { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  children?: ReactNode;
  className?: string;
}

export default function SectionHeader({ eyebrow, title, description, align = "center" }: Omit<SectionProps, "id" | "children" | "className">) {
  return (
    <div className={`mx-auto max-w-3xl ${align === "center" ? "text-center" : "text-left mx-0"}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
