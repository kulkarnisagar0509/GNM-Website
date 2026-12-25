import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { approachSteps } from "@/lib/site";

export default function Approach() {
  return (
    <Section className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-glow-teal" />
      <div className="relative">
        <SectionHeading
          eyebrow="Our Approach"
          title="The GNM Transformation System"
          intro="A structured, mentor-led pathway that takes you from uncertainty to a licensed global nursing career — one clear step at a time."
        />

        <Stagger
          stagger={0.08}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {approachSteps.map((step, i) => (
            <StaggerItem key={step.title}>
              <div className="group relative flex h-full gap-4 rounded-2xl border border-border-soft bg-white p-6 shadow-[0_10px_30px_-12px_rgba(0,96,100,0.15)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_60px_-18px_rgba(0,96,100,0.3)]">
                <div className="flex flex-col items-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-md transition-transform group-hover:scale-110">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i !== approachSteps.length - 1 && (
                    <span className="mt-2 hidden w-px flex-1 bg-gradient-to-b from-primary/30 to-transparent lg:block" />
                  )}
                </div>
                <div className="pt-1">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cta/15 text-cta">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold leading-snug text-heading">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {step.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}

          {/* Closing CTA tile to fill the grid (7 items -> 8th tile) */}
          <StaggerItem>
            <div className="flex h-full flex-col justify-center rounded-2xl bg-primary p-6 text-white shadow-[0_16px_40px_-16px_rgba(0,96,100,0.5)]">
              <Icon
                name="Rocket"
                className="h-8 w-8 text-cta"
              />
              <h3 className="mt-4 font-display text-lg font-bold">
                Your global career, engineered.
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Seven steps. One mentor. A clear path from local nurse to
                global professional.
              </p>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </Section>
  );
}