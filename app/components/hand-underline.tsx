"use client";

import * as m from "motion/react-m";

/** A quick two-stroke underline that draws itself once, after the hero settles. */
export default function HandUnderline() {
    return (
        <svg
            aria-hidden
            viewBox="0 0 160 14"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible"
        >
            <m.path
                d="M3 7.5C38 3.6 92 2.4 157 5M26 11.8C58 9.4 98 8.8 138 10.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                    pathLength: { delay: 0.9, duration: 0.7, ease: [0.23, 1, 0.32, 1] },
                    opacity: { delay: 0.9, duration: 0.01 },
                }}
            />
        </svg>
    );
}
