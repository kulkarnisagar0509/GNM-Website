import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { problems } from "@/lib/site";

export default function Problem() {
  return (
    <Section bg="secondary" className="py-20 sm:py-28">
      <SectionHeading
        eyebrow="The Reality Check"
        title="Why Most Nurses Fail Their First NCLEX Attempt"
        intro="The exam has changed. The journey abroad is harder than the brochures admit. Here's what usually goes wrong — and why generic coaching isn't enough."
      />

      <Stagger
        stagger={0.12}
        className="mt-14 grid gap-6 md:grid-cols-3"
      >
        {problems.map((p, i) => (
          <StaggerItem key={p.title}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-border-soft bg-white p-8 shadow-[0_10px_30px_-12px_rgba(0,96,100,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-18px_rgba(0,96,100,0.32)]">
              <span className="absolute right-5 top-4 font-display text-6xl font-extrabold text-primary/5 transition-colors group-hover:text-primary/10">
                0{i + 1}
              </span>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                <Icon name={p.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-heading">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-body">{p.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}