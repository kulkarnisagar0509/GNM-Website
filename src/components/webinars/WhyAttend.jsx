import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { webinarBenefits } from "@/lib/site";

/**
 * WhyAttend — benefits grid for the Webinars page.
 */
export default function WhyAttend() {
  return (
    <Section bg="secondary" className="py-20 sm:py-28">
      <SectionHeading
        eyebrow="Benefits"
        title="Why Attend?"
        intro="Three reasons these free live sessions are worth an hour of your time."
      />

      <Stagger
        stagger={0.1}
        className="mt-14 grid gap-5 sm:gap-6 md:grid-cols-3"
      >
        {webinarBenefits.map((b) => (
          <StaggerItem key={b.text}>
            <div className="group flex h-full flex-col items-start gap-4 rounded-2xl border border-border-soft bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon name={b.icon} className="h-6 w-6" />
              </span>
              <p className="text-base font-medium leading-relaxed text-heading">
                {b.text}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}