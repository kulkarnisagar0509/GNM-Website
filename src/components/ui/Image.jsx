/**
 * Image — drop-in replacement for next/image using a standard <img> tag.
 *
 * Preserves the two usage patterns from the original codebase:
 *  - `fill` mode: the image absolutely fills its positioned (relative) parent.
 *    The parent already has `position: relative` (e.g. the hero <section> or an
 *    `aspect-[4/5]` portrait wrapper), so we render an absolute, full-size img.
 *  - fixed `width`/`height` mode: a normal inline img sized by CSS classes.
 *
 * Next.js-specific props (`fill`, `sizes`, `priority`, `preload`) are accepted
 * and ignored so the existing JSX doesn't need to change beyond the import.
 */
export default function Image({
  src,
  alt = "",
  width,
  height,
  fill,
  sizes,
  priority,
  preload,
  className = "",
  style,
  ...rest
}) {
  if (fill) {
    return (
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        className={`absolute inset-0 h-full w-full ${className}`}
        style={style}
        {...rest}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={className}
      style={style}
      {...rest}
    />
  );
}