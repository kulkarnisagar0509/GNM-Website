import { Link } from "react-router-dom";

/**
 * Button — reusable CTA. Renders <Link> when `href` is provided, else <button>.
 *
 * variants:
 *  - gold    : primary CTA (gold)
 *  - teal    : primary theme (teal)
 *  - outline : teal outline
 *  - ghost   : transparent, white text (for dark/teal backgrounds)
 *  - white   : solid white (for teal backgrounds)
 *
 * sizes: sm | md | lg
 */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cta disabled:opacity-50 disabled:cursor-not-allowed";

const variants = {
  gold: "bg-cta text-heading shadow-[0_16px_40px_-16px_rgba(212,175,55,0.5)] hover:bg-cta-hover hover:-translate-y-0.5",
  teal:
    "bg-primary text-white shadow-[0_16px_40px_-16px_rgba(0,96,100,0.5)] hover:bg-primary-hover hover:-translate-y-0.5",
  outline:
    "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white",
  ghost:
    "bg-white/10 text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20",
  white:
    "bg-white text-primary shadow-[0_16px_40px_-16px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.35)]",
};

const sizes = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
  lg: "px-8 py-4 text-base",
};

/**
 * Compose the shared button class string for a variant/size.
 * Reused by Button (Link/button) and ModalButton so styling stays in sync.
 */
export function buttonClasses(variant = "gold", size = "md", className = "") {
  return `${base} ${variants[variant] || variants.gold} ${sizes[size] || sizes.md} ${className}`;
}

export default function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "gold",
  size = "md",
  className = "",
  disabled = false,
  icon: Icon,
  iconRight: IconRight,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      <span>{children}</span>
      {IconRight && <IconRight className="h-4 w-4" aria-hidden="true" />}
    </>
  );

  if (href && !disabled) {
    return (
      <Link to={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  );
}