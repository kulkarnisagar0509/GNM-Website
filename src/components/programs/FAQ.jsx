
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { programFAQ } from "@/lib/site";

/**
 * FAQ — accessible accordion for the Programs page.
 * First item open by default; one open at a time is not enforced (multi-open allowed).
 */
export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <Section bg="secondary" className="py-20 sm:py-28">
      <SectionHeading
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        intro="Everything you need to know about the flagship cohort — and if something's missing, just ask."
      />

      <Stagger stagger={0.08} className="mx-auto mt-12 max-w-3xl space-y-4">
        {programFAQ.map((item, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${i}`;
          const btnId = `faq-button-${i}`;
          return (
            <StaggerItem key={item.q}>
              <div
                className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                  isOpen
                    ? "border-primary/30 shadow-card"
                    : "border-border-soft hover:border-primary/20"
                }`}
              >
                <h3 style={{ margin: 0 }}>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-base font-semibold text-heading sm:text-lg">
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-primary text-white rotate-180"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-body sm:px-6 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}