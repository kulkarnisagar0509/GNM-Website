import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { aboutPillars } from "@/lib/site";

/**
 * GlobalScope — value pillars that set GNM apart.
 */
export default function GlobalScope() {
  return (
    <Section bg="secondary" className="py-20 sm:py-28">
      <SectionHeading
        eyebrow="Global Scope"
        title="US, Canada & beyond"
        intro="What makes Global Nurse Mentor different from the agents and coaching factories."
      />

      <Stagger
        stagger={0.1}
        className="mt-14 grid gap-5 sm:gap-6 md:grid-cols-3"
      >
        {aboutPillars.map((p) => (
          <StaggerItem key={p.title}>
            <div className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-border-soft bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-heading">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-body">
                {p.desc}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}