import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { programAudience } from "@/lib/site";

/**
 * WhoIsThisFor — audience grid describing who the flagship cohort serves.
 */
export default function WhoIsThisFor() {
  return (
    <Section bg="secondary" className="py-20 sm:py-28">
      <SectionHeading
        eyebrow="Who Is This For?"
        title="Built for Nurses Ready to Go Global"
        intro="If any of these sound like you, the flagship cohort was designed with your journey in mind."
      />

      <Stagger
        stagger={0.08}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {programAudience.map((a) => (
          <StaggerItem key={a.text}>
            <div className="group flex h-full items-start gap-4 rounded-2xl border border-border-soft bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <p className="text-sm font-medium leading-relaxed text-heading sm:text-base">
                {a.text}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}