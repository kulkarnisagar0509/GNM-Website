import Reveal from "./Reveal";

/**
 * SectionHeading — consistent eyebrow + title + optional intro.
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  light = false,
  className = "",
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <Reveal className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
            light
              ? "bg-white/10 text-white/80 ring-1 ring-white/20"
              : "bg-primary/10 text-primary ring-1 ring-primary/15"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cta" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-5 text-3xl font-bold leading-tight sm:text-4xl md:text-[2.6rem] ${
          light ? "text-white" : "text-heading"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            light ? "text-white/75" : "text-body"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}