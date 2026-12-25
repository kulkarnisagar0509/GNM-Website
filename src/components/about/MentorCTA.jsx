import { BadgeCheck } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import ModalButton from "@/components/ui/ModalButton";
import { mentor } from "@/lib/site";

/**
 * MentorCTA — compact mentor identity strip with a webinar CTA.
 * `bg` controls the section background; the inner card flips for contrast.
 *  - "white" (default): section white, card secondary
 *  - "secondary": section secondary, card white
 */
export default function MentorCTA({ bg = "white" }) {
  const cardBg = bg === "secondary" ? "bg-white" : "bg-bg-secondary";
  return (
    <Section bg={bg} className="py-16 sm:py-20">
      <Reveal>
        <div className={`relative overflow-hidden rounded-[1.75rem] border border-border-soft ${cardBg} p-6 shadow-card sm:p-8`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-glow-teal opacity-60"
          />
          <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
            {/* Identity */}
            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-display text-xl font-extrabold text-heading sm:text-2xl">
                {mentor.name}
              </h2>
              <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                {mentor.roles.map((r) => (
                  <span
                    key={r}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white px-3 py-1.5 text-xs font-semibold text-heading"
                  >
                    <BadgeCheck className="h-3.5 w-3.5 text-primary" />
                    {r}
                  </span>
                ))}
              </div>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-cta" />
                Canada-Based Clinical Professional
              </p>
            </div>

            {/* CTA */}
            <div className="shrink-0">
              <ModalButton
                modal="webinar"
                source="mentor-cta"
                cta="Join Our Next Free Webinar"
                variant="gold"
                size="lg"
                iconRight="ArrowRight"
              >
                Join Our Next Free Webinar
              </ModalButton>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}