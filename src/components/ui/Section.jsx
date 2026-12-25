/**
 * Section — consistent vertical rhythm + max-width container.
 */
export default function Section({
  children,
  className = "",
  containerClassName = "",
  id,
  bg = "default",
}) {
  const bgClass =
    bg === "secondary"
      ? "bg-bg-secondary"
      : bg === "teal"
      ? "bg-primary text-white"
      : bg === "white"
      ? "bg-bg"
      : "bg-bg";

  return (
    <section id={id} className={`relative ${bgClass} ${className}`}>
      <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}