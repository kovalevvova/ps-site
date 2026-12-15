import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";

  return (
    <div className={`flex max-w-3xl flex-col ${alignment} mb-12 sm:mb-16`}>
      {eyebrow && (
        <span
          className={`mb-4 inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${
            light
              ? "border-white/15 bg-white/5 text-accent"
              : "border-accent/15 bg-accent/5 text-accent"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-7 sm:text-lg ${
            light ? "text-white/65" : "text-navy/60"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
