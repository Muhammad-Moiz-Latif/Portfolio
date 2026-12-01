"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";

/**
 * The one authored entrance: the screenshot wipes in from the left as its
 * spread arrives. It starts mostly visible (not hidden), so content is never
 * gated on this animation.
 */
export default function ShotReveal({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <m.div
            className={className}
            initial={{ clipPath: "inset(-90px 14% -90px -90px)", opacity: 0.4 }}
            whileInView={{ clipPath: "inset(-90px 0% -90px -90px)", opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
            {children}
        </m.div>
    );
}
