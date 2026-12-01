"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";

/**
 * The one authored entrance: the screenshot wipes in from its copy side as the
 * spread arrives. It starts mostly visible (not hidden), so content is never
 * gated on this animation. The clip extends past the frame so its shadow isn't cut.
 */
export default function ShotReveal({
    children,
    className,
    fromRight = false,
}: {
    children: ReactNode;
    className?: string;
    /** Wipe in from the right edge (used when the screenshot sits on the left). */
    fromRight?: boolean;
}) {
    const hidden = fromRight ? "inset(-90px -90px -90px 14%)" : "inset(-90px 14% -90px -90px)";
    const shown = "inset(-90px -90px -90px -90px)";

    return (
        <m.div
            className={className}
            initial={{ clipPath: hidden, opacity: 0.4 }}
            whileInView={{ clipPath: shown, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
            {children}
        </m.div>
    );
}
