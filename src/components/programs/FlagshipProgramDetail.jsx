import { CheckCircle2, Crown, Users, Sparkles } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ModalButton from "@/components/ui/ModalButton";
import { programFeatures, flagshipHighlights } from "@/lib/site";

/**
 * FlagshipProgramDetail — the full flagship cohort breakdown for the Programs page.
 */
export default function FlagshipProgramDetail() {
  return (
    <Section bg="white" className="py-20 sm:py-28">
      <SectionHeading
        eyebrow="Flagship Program"
        title="Choose Your Path to Global Nursing"
        intro="A complete, mentor-led cohort that prepares you for the Next-Gen NCLEX and the real journey of practicing nursing abroad."
      />

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
        {/* Left: highlights + feature list */}
        <Reveal>
          <div className="flex flex-wrap gap-2">
            {flagshipHighlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full border border-cta/30 bg-cta/10 px-3.5 py-1.5 text-xs font-semibold text-cta"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {h}
              </span>
            ))}
          </div>

          <ul className="mt-8 space-y-4">
            {programFeatures.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm font-medium text-heading sm:text-base">
                  {f}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <ModalButton
              modal="reserve"
              source="flagship-programs"
              cta="Reserve Your Spot"
              variant="gold"
              size="lg"
              iconRight="ArrowRight"
            >
              Reserve Your Spot
            </ModalButton>
          </div>
        </Reveal>

        {/* Right: premium pricing-style card */}
        <Reveal delay={0.12}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/20 via-cta/10 to-transparent blur-xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-border-soft bg-white p-8 shadow-[0_24px_60px_-18px_rgba(0,96,100,0.32)]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  <Crown className="h-3.5 w-3.5 text-cta" />
                  Flagship
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cta/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-cta">
                  <span className="h-1.5 w-1.5 rounded-full bg-cta pulse-ring" />
                  Live Cohort
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-extrabold text-heading">
                Complete NCLEX &amp; Career Mentorship
              </h3>
              <p className="mt-2 text-sm text-body">
                3-month live cohort. 20 seats. 100% mentor-led.
              </p>

              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-3xl font-extrabold text-primary">
                  Affordable
                </span>
                <span className="mb-1 text-sm font-medium text-body">
                  Fees
                </span>
              </div>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-body">
                Discussed personally
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { k: "3", v: "Months" },
                  { k: "20", v: "Seats" },
                  { k: "100%", v: "Mentor-led" },
                ].map((s) => (
                  <div
                    key={s.v}
                    className="rounded-xl bg-bg-secondary p-3"
                  >
                    <p className="font-display text-xl font-extrabold text-primary">
                      {s.k}
                    </p>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-body">
                      {s.v}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <ModalButton
                  modal="reserve"
                  source="flagship-programs"
                  cta="Reserve Your Spot"
                  variant="teal"
                  size="lg"
                  className="w-full"
                  iconRight="ArrowRight"
                >
                  Reserve Your Spot
                </ModalButton>
              </div>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-body">
                <Users className="h-3.5 w-3.5 text-primary" />
                Only 20 seats available per batch
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}