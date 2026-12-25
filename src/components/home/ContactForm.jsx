
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, User, Mail, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!form.name.trim() || !form.message.trim() || !valid) {
      setError("Please complete all fields with a valid email.");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          company: form.company, // honeypot
        }),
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

  const fieldClass =
    "w-full rounded-xl border border-border-soft bg-bg-secondary px-4 py-3 text-sm text-heading placeholder:text-body/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <AnimatePresence mode="wait">
      {done ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center"
        >
          <CheckCircle2 className="h-12 w-12 text-primary" />
          <h3 className="mt-4 font-display text-2xl font-bold text-heading">
            Message Sent
          </h3>
          <p className="mt-2 max-w-sm text-sm text-body">
            Thank you for reaching out. Our team will get back to you shortly.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={submit}
          noValidate
          className="space-y-4"
        >
          {/* Honeypot — hidden from humans, bots fill it */}
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={update("company")}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div>
            <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-heading">
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body/60" />
              <input
                id="c-name"
                type="text"
                value={form.name}
                onChange={update("name")}
                placeholder="Jane Doe"
                className={`${fieldClass} pl-11`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-heading">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body/60" />
              <input
                id="c-email"
                type="email"
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
                className={`${fieldClass} pl-11`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium text-heading">
              Message
            </label>
            <div className="relative">
              <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-body/60" />
              <textarea
                id="c-message"
                rows={5}
                value={form.message}
                onChange={update("message")}
                placeholder="Tell us about your goals…"
                className={`${fieldClass} resize-none pl-11 pt-3`}
              />
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-heading shadow-[0_16px_40px_-16px_rgba(212,175,55,0.5)] transition-all hover:-translate-y-0.5 hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {submitting ? "Sending…" : "Send Message"}
            <Send className="h-4 w-4" />
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}