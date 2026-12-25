import { Link } from "react-router-dom";
import Image from "@/components/ui/Image";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { site, footerLinks } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-primary text-white">
      {/* decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(50% 60% at 90% 0%, rgba(212,175,55,0.18), transparent 60%), radial-gradient(40% 50% at 0% 100%, rgba(255,255,255,0.08), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt={`${site.name} logo`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-xl object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-base font-extrabold">
                  {site.shortName}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                  Global Nurse Mentor
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">
              {site.tagline} Guided by someone who&apos;s lived the journey.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.quick.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-cta"
                  >
                    <span className="h-px w-3 bg-cta/60 transition-all group-hover:w-5" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Legal
            </h3>
            <ul className="mt-5 space-y-3">
              {footerLinks.legal.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-cta"
                  >
                    <span className="h-px w-3 bg-cta/60 transition-all group-hover:w-5" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 text-white/85 transition-colors hover:text-cta"
                >
                  <Mail className="h-4 w-4 text-cta" />
                  <span className="border-b border-transparent group-hover:border-cta">
                    {site.email}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-white/85">
                <MapPin className="h-4 w-4 text-cta" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-7 text-xs text-white/60 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cta" />
            From Local To Global — Your Career Acceleration
          </p>
        </div>
      </div>
    </footer>
  );
}