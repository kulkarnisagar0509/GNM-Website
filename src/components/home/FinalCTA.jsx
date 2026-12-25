
import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import ModalButton from "@/components/ui/ModalButton";
import Reveal from "@/components/ui/Reveal";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 0%, rgba(212,175,55,0.28), transparent 60%), radial-gradient(40% 50% at 100% 100%, rgba(255,255,255,0.10), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
            Ready to Stop Dreaming and{" "}
            <span className="text-gradient-gold">Start Moving?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/80 sm:text-lg">
            Your global nursing career is one decision away. Take the first
            step today — for free.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ModalButton
              modal="webinar"
              source="final-cta"
              cta="Join Free Webinar"
              variant="gold"
              size="lg"
              icon="PlayCircle"
            >
              Join Free Webinar
            </ModalButton>
            <ModalButton
              modal="reserve"
              source="final-cta"
              cta="Enroll in Flagship Batch"
              variant="white"
              size="lg"
              iconRight="ArrowRight"
            >
              Enroll in Flagship Batch
            </ModalButton>
          </div>
        </Reveal>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-12 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur"
        >
          <GraduationCap className="h-8 w-8 text-cta" />
        </motion.div>
      </div>
    </section>
  );
}