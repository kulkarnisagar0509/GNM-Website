import { MapPin } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { aboutBigPicture } from "@/lib/site";

/**
 * BigPicture — the market context: shortage + waiting talent + target countries.
 */
export default function BigPicture() {
  return (
    <Section bg="secondary" className="py-20 sm:py-28">
      <SectionHeading
        eyebrow="The Big Picture"
        title="A world-class nurse shortage."
        intro="A generation of skilled nurses waiting for a door to open."
      />

      <div className="mx-auto mt-10 max-w-3xl space-y-5">
        {aboutBigPicture.paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <p className="text-center text-base leading-relaxed text-body sm:text-lg">
              {p}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.16}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-body">
            Target destinations
          </span>
          {aboutBigPicture.countries.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1.5 rounded-full border border-cta/30 bg-cta/10 px-4 py-1.5 text-sm font-semibold text-cta"
            >
              <MapPin className="h-4 w-4" />
              {c}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}