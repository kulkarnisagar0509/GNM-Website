
import { createContext, useContext, useCallback, useState } from "react";
import WebinarModal from "./WebinarModal";
import ReserveModal from "./ReserveModal";

const ModalContext = createContext(null);

/**
 * ModalProvider — app-wide modal state. Mounted once in layout.js.
 * Any client component (e.g. ModalButton) calls useModal().openModal(type, {source, cta}).
 */
export default function ModalProvider({ children }) {
  const [state, setState] = useState({ type: null, source: "", cta: "" });

  const openModal = useCallback((type, meta = {}) => {
    setState({ type, source: meta.source || "", cta: meta.cta || "" });
  }, []);

  const closeModal = useCallback(() => {
    setState((s) => ({ ...s, type: null }));
  }, []);

  const value = { openModal, closeModal, isOpen: !!state.type };

  return (
    <ModalContext.Provider value={value}>
      {children}
      <WebinarModal
        open={state.type === "webinar"}
        onClose={closeModal}
        source={state.source}
        cta={state.cta}
      />
      <ReserveModal
        open={state.type === "reserve"}
        onClose={closeModal}
        source={state.source}
        cta={state.cta}
      />
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    // Safe no-op fallback so a ModalButton rendered outside a provider doesn't crash.
    return {
      openModal: () => {},
      closeModal: () => {},
      isOpen: false,
    };
  }
  return ctx;
}