import { useCallback, useEffect, useRef, useState } from "react";
import "./productModal.scss";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const CLOSE_DURATION_MS = 220;

function ProductModal({ product, onClose, triggerRef }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const restoreFocusRef = useRef(true);
  const isClosingRef = useRef(false);
  const closeTimerRef = useRef(null);
  const [isClosing, setIsClosing] = useState(false);

  const requestClose = useCallback(
    (restoreFocus = true) => {
      if (isClosingRef.current) return;
      restoreFocusRef.current = restoreFocus;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion || !restoreFocus) {
        onClose();
        return;
      }

      isClosingRef.current = true;
      setIsClosing(true);
      closeTimerRef.current = window.setTimeout(() => {
        isClosingRef.current = false;
        setIsClosing(false);
        onClose();
      }, CLOSE_DURATION_MS);
    },
    [onClose]
  );

  useEffect(() => {
    if (!product) return;

    const triggerElement = triggerRef?.current ?? null;
    restoreFocusRef.current = true;
    isClosingRef.current = false;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      }
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose(true);
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !modalRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !modalRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      isClosingRef.current = false;
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;

      if (
        restoreFocusRef.current &&
        triggerElement &&
        typeof triggerElement.focus === "function"
      ) {
        triggerElement.focus();
      }
    };
  }, [product, requestClose, triggerRef]);

  if (!product) return null;

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      requestClose(true);
    }
  };

  return (
    <div
      className={`product_modal_overlay ${isClosing ? "is_closing" : ""}`}
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        className={`product_modal_dialog ${isClosing ? "is_closing" : ""}`}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product_modal_title"
        aria-describedby="product_modal_description"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="product_modal_close"
          onClick={() => requestClose(true)}
          aria-label="Fechar detalhes do produto"
        >
          <i className="bi bi-x-lg" aria-hidden="true"></i>
        </button>

        <div className="product_modal_body">
          <div className="product_modal_media">
            <img
              src={product.image}
              alt={product.imageAlt}
              decoding="async"
            />
            <span className="product_modal_category">{product.category}</span>
          </div>

          <div className="product_modal_content">
            <div className="product_modal_header">
              <h2 id="product_modal_title">{product.name}</h2>
              {product.price && (
                <span className="product_modal_price">{product.price}</span>
              )}
            </div>

            <div
              id="product_modal_description"
              className="product_modal_paragraphs"
            >
              {product.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="product_modal_benefits">
              <h3>Diferenciais e Benefícios</h3>
              <ul>
                {product.benefits.map((benefit, index) => (
                  <li key={index}>
                    <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="product_modal_actions">
              <a
                href="#order"
                className="product_modal_cta"
                onClick={() => requestClose(false)}
              >
                Fazer Pedido <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
              <button
                type="button"
                className="product_modal_secondary"
                onClick={() => requestClose(true)}
              >
                Voltar aos Produtos
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
