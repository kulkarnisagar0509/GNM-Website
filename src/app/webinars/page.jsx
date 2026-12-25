import usePageMeta from "@/lib/usePageMeta";
import { Calendar, Clock, Lock, AlertCircle, Users } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import ModalButton from "@/components/ui/ModalButton";
import WhyAttend from "@/components/webinars/WhyAttend";
import { webinars } from "@/lib/site";

export default function WebinarsPage() {
  usePageMeta({
    title: "Webinars",
    description:
      "Free, live, mentor-led webinars on NCLEX, global licensing, and nursing career pathways — plus why they're worth your time. Reserve before seats fill up.",
  });
  return (
    <>
      <PageHero
        eyebrow="Free · Live · Online"
        title="Webinars & Events"
        intro="Join our free live sessions to get the latest guidance on NCLEX, global licensing, and nursing career pathways."
      />

      <Section className="py-20 sm:py-24">
        <SectionHeading
          eyebrow="Free Career Roadmap Webinar"
          title="Upcoming Sessions"
          intro="Learn the exact NNAS/WES process and avoid common NCLEX mistakes."
        />

        <Stagger stagger={0.14} className="mt-14 grid gap-6 md:grid-cols-2">
          {webinars.map((w) => {
            const full = w.statusTone === "full";
            return (
              <StaggerItem key={w.title}>
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-8 shadow-[0_10px_30px_-12px_rgba(0,96,100,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-18px_rgba(0,96,100,0.32)] ${
                    full ? "border-border-soft" : "border-cta/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                        full ? "bg-bg-secondary text-body" : "bg-cta/15 text-cta"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          full ? "bg-body/50" : "bg-cta pulse-ring"
                        }`}
                      />
                      {w.status}
                    </span>
                    {w.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {w.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-6 font-display text-2xl font-bold leading-snug text-heading">
                    {w.title}
                  </h2>

                  <div className="mt-6 space-y-3 text-sm">
                    <p className="flex items-center gap-2 text-body">
                      <Calendar className="h-4 w-4 text-primary" />
                      {w.date}
                    </p>
                    <p className="flex items-center gap-2 text-body">
                      <Clock className="h-4 w-4 text-primary" />
                      {w.time}
                    </p>
                  </div>

                  <div className="mt-8 flex-1" />

                  {full ? (
                    <button
                      type="button"
                      disabled
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-soft bg-bg-secondary px-6 py-3.5 text-sm font-semibold text-body/60"
                    >
                      <Lock className="h-4 w-4" />
                      Registration Closed
                    </button>
                  ) : (
                    <ModalButton
                      modal="webinar"
                      source="webinar-card-page"
                      cta="Register Now"
                      variant="gold"
                      size="md"
                      className="w-full"
                      iconRight="ArrowRight"
                    >
                      Register Now
                    </ModalButton>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal>
          <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm italic text-body">
            <Users className="h-4 w-4 text-primary" />
            * Spots are limited for each session.
          </p>
        </Reveal>
      </Section>

      <WhyAttend />
    </>
  );
}