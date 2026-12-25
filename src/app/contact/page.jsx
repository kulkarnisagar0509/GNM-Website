import usePageMeta from "@/lib/usePageMeta";
import { Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/home/ContactForm";
import MentorCTA from "@/components/about/MentorCTA";
import WebinarCTA from "@/components/home/WebinarCTA";
import Newsletter from "@/components/home/Newsletter";
import { site } from "@/lib/site";


const channels = [
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: site.location,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 1–2 business days",
  },
];

export default function ContactPage() {
  usePageMeta({
    title: "Contact Us",
    description:
      "Get in touch with Global Nurse Mentor — email us at Globalnursementor@gmail.com or send a message and we'll get back to you shortly.",
  });
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk About Your"
        highlight="Global Career"
        intro="Have a question about the program, a webinar, or your next step? We'd love to hear from you."
      />

      <Section className="py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left: contact details */}
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-heading sm:text-3xl">
              Reach Out Directly
            </h2>
            <p className="mt-3 max-w-md text-base text-body">
              Whether you&apos;re ready to join the next batch or just
              exploring your options, we&apos;re here to help you find the
              right path.
            </p>

            <ul className="mt-8 space-y-4">
              {channels.map((c) => {
                const Inner = (
                  <div className="flex items-start gap-4 rounded-2xl border border-border-soft bg-white p-5 shadow-[0_10px_30px_-12px_rgba(0,96,100,0.15)] transition-all hover:-translate-y-0.5 hover:border-primary/30">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-body/70">
                        {c.label}
                      </p>
                      <p className="mt-0.5 font-medium text-heading">
                        {c.value}
                      </p>
                    </div>
                    {c.href && (
                      <ArrowUpRight className="ml-auto h-4 w-4 text-primary" />
                    )}
                  </div>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className="block">
                        {Inner}
                      </a>
                    ) : (
                      Inner
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-border-soft bg-white p-7 shadow-[0_24px_60px_-24px_rgba(0,96,100,0.3)] sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-heading">
                Send a Message
              </h2>
              <p className="mt-2 text-sm text-body">
                Fill in the form and we&apos;ll be in touch shortly.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <MentorCTA bg="secondary" />
      <WebinarCTA />
      <Newsletter />
    </>
  );
}