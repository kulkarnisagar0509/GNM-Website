import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { aboutVision } from "@/lib/site";

/**
 * Vision — closing mission statement on a light field.
 */
export default function Vision() {
  return (
    <Section bg="white" className="py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-glow-teal opacity-70"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary ring-1 ring-primary/15">
            <span className="h-1.5 w-1.5 rounded-full bg-cta" />
            Our Vision
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-extrabold leading-tight text-heading sm:text-4xl">
            A world where your nursing degree opens doors{" "}
            <span className="text-gradient-gold">anywhere on the planet.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            {aboutVision.paragraph}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}