import { useEffect, type RefObject } from "react";

const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal focus management: moves focus into `ref` when `active` turns true,
 * keeps Tab / Shift+Tab inside it, and restores focus to whatever had it
 * before when the dialog closes. Mark the preferred first element with
 * `data-autofocus`. The container should have `tabIndex={-1}` as a fallback.
 * Pass `onEscape` for dialogs that don't already handle Escape themselves.
 */
export function useFocusTrap(
    active: boolean,
    ref: RefObject<HTMLElement | null>,
    onEscape?: () => void,
) {
    useEffect(() => {
        if (!active) return;

        const container = ref.current;
        if (!container) return;

        const previouslyFocused = document.activeElement as HTMLElement | null;

        const getItems = () =>
            Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));

        const initial =
            container.querySelector<HTMLElement>("[data-autofocus]") ??
            getItems()[0] ??
            container;
        initial.focus({ preventScroll: true });

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && onEscape) {
                onEscape();
                return;
            }

            if (event.key !== "Tab") return;

            const items = getItems();
            if (items.length === 0) {
                event.preventDefault();
                container.focus();
                return;
            }

            const first = items[0];
            const last = items[items.length - 1];
            const current = document.activeElement;
            const outside = !container.contains(current);

            if (event.shiftKey && (current === first || outside)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (current === last || outside)) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            previouslyFocused?.focus?.({ preventScroll: true });
        };
    }, [active, ref, onEscape]);
}
