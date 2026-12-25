
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

/**
 * ModalShell — accessible dialog: backdrop, Esc-to-close, scroll-lock,
 * focus-first-field, click-outside-to-close. Renders a title + close button
 * and a scrollable body.
 */
export default function ModalShell({
  open,
  onClose,
  title,
  titleId = "modal-title",
  children,
  maxWidth = "max-w-lg",
}) {
  const panelRef = useRef(null);

  // Esc to close + body scroll lock while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // focus first focusable in the panel
    const t = setTimeout(() => {
      const el = panelRef.current?.querySelector(
        "input, textarea, select, button"
      );
      el?.focus();
    }, 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:p-6">
          {/* backdrop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-heading/60 backdrop-blur-sm"
          />
          {/* panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            className={`relative my-8 w-full ${maxWidth} rounded-2xl border border-border-soft bg-white shadow-[0_24px_70px_-20px_rgba(0,96,100,0.45)]`}
          >
            {/* header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-soft px-6 py-5">
              <h3
                id={titleId}
                className="font-display text-xl font-extrabold text-heading"
              >
                {title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="-mr-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-body transition-colors hover:bg-bg-secondary hover:text-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {/* body */}
            <div className="px-6 py-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}