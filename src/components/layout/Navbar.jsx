
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Image from "@/components/ui/Image";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import ModalButton from "@/components/ui/ModalButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useLocation().pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(0,96,100,0.25)] border-b border-border-soft"
          : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
        style={{ height: scrolled ? "4rem" : "5rem" }}
        aria-label="Primary"
      >
        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5"
          aria-label={`${site.name} home`}
        >
          <Image
            src="/logo.png"
            alt={`${site.name} logo`}
            width={64}
            height={64}
            priority
            className="h-16 w-16 rounded-xl object-contain"
          />
          <span className="flex flex-col leading-none">
            <span
              className={`font-display text-xl font-extrabold tracking-tight transition-colors duration-500 ${
                scrolled ? "text-heading" : "text-white"
              }`}
            >
              {site.shortName}
            </span>
            <span
              className={`text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${
                scrolled ? "text-primary" : "text-white/70"
              }`}
            >
              Global Nurse Mentor
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  scrolled
                    ? isActive(link.href)
                      ? "text-primary"
                      : "text-body hover:text-primary"
                    : isActive(link.href)
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-active"
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full ${
                      scrolled ? "bg-cta" : "bg-white"
                    }`}
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <ModalButton
            modal="reserve"
            source="navbar"
            cta="Join Next Batch"
            variant="gold"
            size="sm"
          >
            Join Next Batch
          </ModalButton>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors lg:hidden ${
            scrolled
              ? "text-primary hover:bg-primary/10"
              : "text-white hover:bg-white/15"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-white/95 backdrop-blur-xl border-b border-border-soft lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive(link.href)
                        ? "bg-primary/10 text-primary"
                        : "text-body hover:bg-bg-secondary hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2" onClick={() => setOpen(false)}>
                <ModalButton
                  modal="reserve"
                  source="navbar"
                  cta="Join Next Batch"
                  variant="gold"
                  className="w-full"
                >
                  Join Next Batch
                </ModalButton>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}