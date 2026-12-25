import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { trustIndicators } from "@/lib/site";

export default function TrustIndicators() {
  return (
    <section className="relative bg-bg py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Stagger
          stagger={0.1}
          className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {trustIndicators.map((item) => (
            <StaggerItem key={item.title}>
              <div className="group h-full rounded-2xl border border-border-soft bg-white p-6 shadow-[0_10px_30px_-12px_rgba(0,96,100,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_60px_-18px_rgba(0,96,100,0.32)]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-base font-bold text-heading">
                  {item.title}
                </h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold text-primary">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-1 text-sm text-body">{item.metricLabel}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}