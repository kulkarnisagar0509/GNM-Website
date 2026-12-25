import { useEffect } from "react";

const SITE_NAME = "Global Nurse Mentor";
const DEFAULT_TITLE = `${SITE_NAME} | NCLEX & Global Nursing Career Mentorship`;
const DEFAULT_DESCRIPTION =
  "NCLEX exam guidance and nursing career mentorship from a Canada-based clinical nurse manager. Honest pathways, no empty promises.";

/**
 * usePageMeta — replaces Next.js `export const metadata` on each page.
 *
 * Reproduces the layout's title template ("%s | Global Nurse Mentor") and keeps
 * the <meta name="description">, Open Graph and Twitter tags in sync as the user
 * navigates between client-side routes.
 *
 * @param {{ title?: string, description?: string, absolute?: boolean }} meta
 */
export default function usePageMeta({ title, description, absolute } = {}) {
  useEffect(() => {
    const fullTitle =
      !title || absolute
        ? title || DEFAULT_TITLE
        : `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    const desc = description || DEFAULT_DESCRIPTION;
    setMeta("name", "description", desc);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", desc);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", desc);
  }, [title, description, absolute]);
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}