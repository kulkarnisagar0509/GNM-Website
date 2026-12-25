import Image from "@/components/ui/Image";
import { Quote, BadgeCheck } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { mentor } from "@/lib/site";
import { aboutWhyStarted } from "@/lib/site";

/**
 * WhyWeStarted — the mentor's personal "why": portrait + pull-quote + narrative.
 */
export default function WhyWeStarted() {
  return (
    <Section bg="white" className="py-20 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Portrait */}
        <Reveal>
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/25 via-cta/15 to-transparent blur-2xl"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] ring-1 ring-border-soft shadow-2xl">
              <Image
                src="/mentor.png"
                alt={`${mentor.name} — Canada-based nurse mentor`}
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(0,96,100,0.35) 100%)",
                }}
              />
            </div>
            <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-5 py-2.5 shadow-xl ring-1 ring-border-soft">
              <BadgeCheck className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-heading">
                Canada-based Clinical Leader
              </span>
            </div>
          </div>
        </Reveal>

        {/* Quote + narrative */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary ring-1 ring-primary/15">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" />
              Why We Started
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mt-6 rounded-2xl border border-border-soft bg-bg-secondary p-7 shadow-card">
              <Quote className="absolute -top-3 left-6 h-7 w-7 rounded-full bg-cta text-heading" />
              <p className="font-display text-2xl font-extrabold leading-snug text-primary sm:text-3xl">
                “{aboutWhyStarted.quote}”
              </p>
            </div>
          </Reveal>

          <div className="mt-6 space-y-5">
            {aboutWhyStarted.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.12 + i * 0.08}>
                <p className="text-base leading-relaxed text-body sm:text-lg">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}