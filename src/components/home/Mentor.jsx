
import Image from "@/components/ui/Image";
import { motion } from "motion/react";
import { Quote, ArrowRight, Award, GraduationCap, MapPin, BadgeCheck } from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { mentor } from "@/lib/site";

const roleIcons = [Award, GraduationCap, GraduationCap, MapPin];

export default function Mentor() {
  return (
    <Section bg="secondary" className="py-20 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Portrait */}
        <Reveal>
          <div className="relative mx-auto w-full max-w-md">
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
                    "linear-gradient(180deg, transparent 50%, rgba(0,96,100,0.35) 100%)",
                }}
              />
            </div>

            {/* floating credential chip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-5 py-2.5 shadow-xl ring-1 ring-border-soft"
            >
              <BadgeCheck className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-heading">
                Canada-based Clinical Leader
              </span>
            </motion.div>
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary ring-1 ring-primary/15">
              <span className="h-1.5 w-1.5 rounded-full bg-cta" />
              Meet Your Mentor
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-heading sm:text-4xl">
              {mentor.headline}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-4 flex flex-wrap gap-2">
              {mentor.roles.map((r, i) => {
                const Ic = roleIcons[i] || BadgeCheck;
                return (
                  <span
                    key={r}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white px-3 py-1.5 text-xs font-semibold text-heading"
                  >
                    <Ic className="h-3.5 w-3.5 text-primary" />
                    {r}
                  </span>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="relative mt-7 rounded-2xl border border-border-soft bg-white p-6 shadow-[0_10px_30px_-12px_rgba(0,96,100,0.18)]">
              <Quote className="absolute -top-3 left-6 h-7 w-7 rounded-full bg-cta text-heading" />
              <p className="text-base leading-relaxed text-body">
                {mentor.story}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-8">
              <Button href={mentor.href} variant="teal" size="lg" iconRight={ArrowRight}>
                {mentor.cta}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}