import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

/**
 * Modal keyboard behaviour for overlays: Escape closes, Tab cycles within `containers`,
 * focus moves inside on open and returns to the triggering element on close.
 */
export const useDialogFocus = (
  active: boolean,
  containers: RefObject<HTMLElement>[],
  onEscape: () => void,
  initialFocus?: RefObject<HTMLElement>,
) => {
  const escapeRef = useRef(onEscape);
  escapeRef.current = onEscape;

  useEffect(() => {
    if (!active) return;
    const previous = document.activeElement as HTMLElement | null;

    const focusables = () =>
      containers.flatMap((c) => {
        const el = c.current;
        if (!el) return [];
        const inner = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE));
        return el.matches(FOCUSABLE) ? [el, ...inner] : inner;
      });
    const inside = (node: Node | null) => containers.some((c) => c.current?.contains(node));

    if (!inside(document.activeElement)) (initialFocus?.current ?? focusables()[0])?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return escapeRef.current();
      if (e.key !== "Tab") return;
      const list = focusables();
      if (!list.length) return;
      const i = list.indexOf(document.activeElement as HTMLElement);
      const nextIndex = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : i === -1 || i === list.length - 1 ? 0 : i + 1;
      e.preventDefault();
      list[nextIndex].focus();
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
};
