"use client";

import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

/**
 * One continuous line: knotted on the left, straight by the right. It is drawn
 * as the section scrolls into view, so the visitor watches it get simple.
 */
export default function AboutThread({ d }: { d: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 1", "start 0.62"],
    });
    const clipPath = useTransform(scrollYProgress, (p) => {
        const done = p > 0 ? Math.min(1, p) : 0;
        return `inset(-20px ${(1 - done) * 100}% -20px -20px)`;
    });
    const end = useTransform(scrollYProgress, [0.92, 1], [0, 1]);

    return (
        <div ref={ref} aria-hidden className="relative h-[clamp(84px,17vh,170px)] w-full">
            <m.svg
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
                style={{ clipPath: reduce ? "none" : clipPath }}
            >
                <path
                    d={d}
                    fill="none"
                    stroke="var(--paper)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                />
            </m.svg>
            <m.span
                className="absolute right-0 top-1/2 -mt-2 size-4 translate-x-1/2 rounded-full bg-accent"
                style={{ opacity: reduce ? 1 : end, scale: reduce ? 1 : end }}
            />
        </div>
    );
}
