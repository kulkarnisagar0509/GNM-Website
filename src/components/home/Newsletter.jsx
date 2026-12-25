
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      if (res.ok) {
        setDone(true);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error — please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative bg-bg py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border-soft bg-white p-8 shadow-[0_24px_60px_-24px_rgba(0,96,100,0.3)] sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-glow-teal opacity-70"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-2">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                  <Mail className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-3xl font-extrabold text-heading sm:text-4xl">
                  Stay in the Loop
                </h2>
                <p className="mt-3 max-w-md text-base text-body">
                  Get notified about upcoming webinars, batch openings, and
                  nursing career insights.
                </p>
              </div>

              <div>
                <AnimatePresence mode="wait">
                  {done ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-6"
                    >
                      <CheckCircle2 className="h-8 w-8 text-primary" />
                      <div>
                        <p className="font-display text-lg font-bold text-heading">
                          You&apos;re on the list!
                        </p>
                        <p className="text-sm text-body">
                          Watch your inbox for the next batch opening.
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={submit}
                      noValidate
                      className="space-y-3"
                    >
                      {/* Honeypot — hidden from humans, bots fill it */}
                      <input
                        type="text"
                        name="company"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="hidden"
                      />
                      <label htmlFor="newsletter-email" className="sr-only">
                        Email address
                      </label>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <input
                          id="newsletter-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          aria-invalid={!!error}
                          className="w-full rounded-full border border-border-soft bg-bg-secondary px-5 py-3.5 text-sm text-heading placeholder:text-body/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                        />
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-heading shadow-[0_16px_40px_-16px_rgba(212,175,55,0.5)] transition-all hover:-translate-y-0.5 hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                        >
                          {submitting ? "Subscribing…" : "Subscribe"}
                          <Send className="h-4 w-4" />
                        </button>
                      </div>
                      {error && (
                        <p className="pl-2 text-sm text-red-600">{error}</p>
                      )}
                      <p className="pl-2 text-xs text-body/70">
                        No spam. Unsubscribe anytime.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}