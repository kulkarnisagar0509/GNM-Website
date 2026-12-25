
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, User, Mail, Phone, Globe, MessageSquare } from "lucide-react";
import ModalShell from "./ModalShell";
import { programInterests, commonCountries } from "@/lib/site";

const fieldClass =
  "w-full rounded-xl border border-border-soft bg-bg-secondary px-4 py-3 text-sm text-heading placeholder:text-body/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

const successMsg =
  "Thank you for registering for our free webinar. Our team will contact you shortly.";

export default function WebinarModal({ open, onClose, source, cta }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    interest: "",
    message: "",
    company: "", // honeypot
  });
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!form.name.trim() || !validEmail || !form.phone.trim() || !form.country.trim()) {
      setError("Please fill in your name, email, phone, and country.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/webinar-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source, cta }),
      });
      if (res.ok) setDone(true);
      else {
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
    <ModalShell open={open} onClose={onClose} title="Register for Free Webinar">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center"
          >
            <CheckCircle2 className="h-12 w-12 text-primary" />
            <p className="mt-4 max-w-sm text-sm text-heading">{successMsg}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Close
            </button>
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
            <input type="hidden" name="source" value={source} />
            <input type="hidden" name="cta" value={cta} />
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

            <Field label="Full Name" id="w-name" icon={User}>
              <input id="w-name" type="text" value={form.name} onChange={update("name")} placeholder="Jane Doe" className={`${fieldClass} pl-11`} required />
            </Field>

            <Field label="Email Address" id="w-email" icon={Mail}>
              <input id="w-email" type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" className={`${fieldClass} pl-11`} required />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Phone Number" id="w-phone" icon={Phone}>
                <input id="w-phone" type="tel" value={form.phone} onChange={update("phone")} placeholder="+1 555 000 0000" className={`${fieldClass} pl-11`} required />
              </Field>
              <Field label="Country" id="w-country" icon={Globe}>
                <input id="w-country" type="text" value={form.country} onChange={update("country")} list="w-countries" placeholder="India" className={`${fieldClass} pl-11`} required />
                <datalist id="w-countries">
                  {commonCountries.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </Field>
            </div>

            <div>
              <label htmlFor="w-interest" className="mb-1.5 block text-sm font-medium text-heading">
                Preferred Program / Interest <span className="text-body/60">(optional)</span>
              </label>
              <select id="w-interest" value={form.interest} onChange={update("interest")} className={fieldClass}>
                <option value="">Select an option…</option>
                {programInterests.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <Field label="Message / Questions" id="w-message" icon={MessageSquare} optional>
              <textarea id="w-message" rows={3} value={form.message} onChange={update("message")} placeholder="Anything you'd like us to know?" className={`${fieldClass} resize-none pl-11 pt-3`} />
            </Field>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold text-heading shadow-[0_16px_40px_-16px_rgba(212,175,55,0.5)] transition-all hover:-translate-y-0.5 hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {submitting ? "Registering…" : "Register Now"}
              <Send className="h-4 w-4" />
            </button>
            <p className="text-center text-xs text-body/70">
              We&apos;ll only use your details to contact you about the webinar.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </ModalShell>
  );
}

function Field({ label, id, icon: Icon, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-heading">
        {label} {optional && <span className="text-body/60">(optional)</span>}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body/60" />
        )}
        {children}
      </div>
    </div>
  );
}