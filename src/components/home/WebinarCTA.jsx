
import { motion } from "motion/react";
import { ArrowRight, CalendarCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import ModalButton from "@/components/ui/ModalButton";
import Reveal from "@/components/ui/Reveal";

export default function WebinarCTA() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(45% 60% at 15% 20%, rgba(212,175,55,0.25), transparent 60%), radial-gradient(50% 60% at 90% 90%, rgba(255,255,255,0.10), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/20">
            <CalendarCheck className="h-4 w-4 text-cta" />
            Free Webinar
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Your global nursing career begins with{" "}
            <span className="text-gradient-gold">one decision.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/80 sm:text-lg">
            Join a free live webinar and discover the honest, mentor-led
            pathway from local nursing to an international career.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ModalButton
              modal="webinar"
              source="webinar-cta"
              cta="Register for Free Webinar"
              variant="gold"
              size="lg"
              iconRight="ArrowRight"
            >
              Register for Free Webinar
            </ModalButton>
            <Button href="/programs" variant="ghost" size="lg">
              Explore the Program
            </Button>
          </div>
        </Reveal>

        {/* decorative pulse dot */}
        <motion.span
          aria-hidden="true"
          className="mx-auto mt-12 flex h-3 w-3 rounded-full bg-cta pulse-ring"
        />
      </div>
    </section>
  );
}