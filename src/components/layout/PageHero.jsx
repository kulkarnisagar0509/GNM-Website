
import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";

/**
 * PageHero — consistent premium header for inner pages.
 */
export default function PageHero({ eyebrow, title, highlight, intro, children }) {
  return (
    <section className="relative overflow-hidden bg-primary pt-32 pb-20 sm:pt-36 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(50% 60% at 80% 0%, rgba(212,175,55,0.22), transparent 60%), radial-gradient(45% 55% at 0% 30%, rgba(255,255,255,0.10), transparent 60%)",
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
        {eyebrow && (
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/20">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" />
              {eyebrow}
            </span>
          </Reveal>
        )}
        <Reveal delay={0.08}>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl">
            {title}{" "}
            {highlight && <span className="text-gradient-gold">{highlight}</span>}
          </h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-base text-white/80 sm:text-lg">
              {intro}
            </p>
          </Reveal>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}