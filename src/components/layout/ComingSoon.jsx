import { Sparkles, ArrowRight, PlayCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

/**
 * ComingSoon — on-brand placeholder block for pages awaiting content.
 */
export default function ComingSoon({ title, message, teaser = [] }) {
  return (
    <section className="relative bg-bg py-20 sm:py-24">
      <div aria-hidden="true" className="absolute inset-0 bg-glow-teal opacity-70" />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
            <Sparkles className="h-7 w-7" />
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 font-display text-3xl font-extrabold text-heading sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-4 max-w-xl text-base text-body">{message}</p>
        </Reveal>

        {teaser.length > 0 && (
          <Reveal delay={0.24}>
            <ul className="mx-auto mt-8 grid max-w-xl gap-2 text-left sm:grid-cols-2">
              {teaser.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2 rounded-xl border border-border-soft bg-white px-4 py-3 text-sm font-medium text-heading"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cta" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal delay={0.32}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/webinars" variant="gold" size="lg" icon={PlayCircle}>
              Join Free Webinar
            </Button>
            <Button href="/" variant="outline" size="lg" iconRight={ArrowRight}>
              Back to Home
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}