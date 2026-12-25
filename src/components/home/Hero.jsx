
import Image from "@/components/ui/Image";
import { motion } from "motion/react";
import ModalButton from "@/components/ui/ModalButton";
import { trustTags } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden bg-primary">
      {/* Background image — desktop */}
      <Image
        src="/hero1.jpg"
        alt="Nurses collaborating in an international healthcare environment"
        fill
        preload
        sizes="100vw"
        className="hidden object-cover lg:block"
        style={{ objectPosition: "center center" }}
      />
      {/* Background image — mobile only */}
      <Image
        src="/hero2.jpg"
        alt="Nurses collaborating in an international healthcare environment"
        fill
        sizes="100vw"
        className="object-cover lg:hidden"
        style={{ objectPosition: "30% center" }}
      />

      {/* Legibility overlay — stays dark across the full text column on the
          left, then fades to transparent so the right side shows the image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:block"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,96,100,0) 72%, rgba(0,96,100,0.20) 100%), linear-gradient(90deg, rgba(0,96,100,0.88) 0%, rgba(0,96,100,0.84) 42%, rgba(0,96,100,0.40) 60%, rgba(0,96,100,0) 74%)",
        }}
      />
      {/* Mobile overlay — vertical gradient (text stacks, not side-by-side) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,96,100,0.55) 0%, rgba(0,96,100,0.35) 100%)",
        }}
      />

      {/* Bottom fade into the white next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl items-end px-5 pb-10 pt-28 sm:px-8 sm:pt-32 lg:items-center lg:pb-24">
        <div className="max-w-2xl text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-wrap gap-2"
          >
            {trustTags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/20 backdrop-blur"
              >
                {t}
              </span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl"
          >
            From Local To Global:{" "}
            <span className="text-[#D4AF37]">Your Career Acceleration</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.40)] sm:text-lg"
          >
            NCLEX exam guidance and nursing career mentorship from a
            Canada-based clinical nurse manager. Honest pathways, no empty
            promises.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
            className="mt-9"
          >
            <ModalButton
              modal="webinar"
              source="hero"
              cta="Register for Free Webinar"
              variant="gold"
              size="lg"
              icon="PlayCircle"
            >
              Register for Free Webinar
            </ModalButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}