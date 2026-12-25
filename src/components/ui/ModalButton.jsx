
import { buttonClasses } from "./Button";
import Icon from "./Icon";
import { useModal } from "@/components/modals/ModalProvider";

/**
 * ModalButton — CTA that opens a modal instead of navigating.
 * Server components can render this passing only serializable props:
 *   <ModalButton modal="webinar" source="hero" cta="Register for Free Webinar"
 *     variant="gold" size="lg" icon="PlayCircle">Register for Free Webinar</ModalButton>
 * Icons are referenced by string name (rendered via Icon), not as components.
 */
export default function ModalButton({
  children,
  modal,
  source = "",
  cta = "",
  variant = "gold",
  size = "md",
  className = "",
  disabled = false,
  icon,
  iconRight,
}) {
  const { openModal } = useModal();

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => openModal(modal, { source, cta })}
      className={buttonClasses(variant, size, className)}
    >
      {icon && <Icon name={icon} className="h-4 w-4" aria-hidden="true" />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}