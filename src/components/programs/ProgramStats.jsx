import Section from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { programStats } from "@/lib/site";

/**
 * ProgramStats — 4-up metric strip beneath the Programs hero.
 */
export default function ProgramStats() {
  return (
    <Section bg="white" className="py-16 sm:py-20">
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-glow-teal opacity-60"
        />
        <Stagger
          stagger={0.1}
          className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {programStats.map((s) => (
            <StaggerItem key={s.label}>
              <div className="group h-full rounded-2xl border border-border-soft bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <p className="mt-4 font-display text-2xl font-extrabold text-primary sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-body">
                  {s.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}