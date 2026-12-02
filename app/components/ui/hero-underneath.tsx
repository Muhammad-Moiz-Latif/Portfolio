"use client";

import { useEffect, useRef } from "react";
import { mono } from "@/app/fonts";
import HeroName from "./hero-name";

/** The kind of system that sits under a "simple" screen. Drawn on a 1366x552 sheet. */
const NODES = [
    { label: "auth · JWT", x: 150, y: 52 },
    { label: "WebSocket rooms", x: 330, y: 150 },
    { label: "REST API", x: 392, y: 262 },
    { label: "browser · React", x: 96, y: 300 },
    { label: "Redis pub/sub", x: 930, y: 56 },
    { label: "BullMQ worker", x: 1130, y: 160 },
    { label: "PostgreSQL", x: 880, y: 262 },
    { label: "Stripe webhook", x: 1100, y: 318 },
];

const WIRES = [
    "M170 300V196H400V167",
    "M232 312H315V262H392",
    "M260 52H400V133",
    "M468 150H683V56H930",
    "M484 262H683V280H880",
    "M1062 56H1200V143",
    "M1130 172H960V245",
    "M990 262H1040V318H1100",
    "M96 312H44V440H683V280",
];

const RADIUS = 158;

/**
 * A lens that follows the pointer behind the portrait and shows what is under
 * the surface: the name turns into a drafting hatch over a live system diagram.
 * It passes across once on load so nobody has to guess that it is there.
 */
export default function HeroUnderneath() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const layer = ref.current;
        const stage = layer?.parentElement;
        if (!layer || !stage) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const target = { x: 0, y: 0, r: 0 };
        const now = { x: 0, y: 0, r: 0 };
        let frame = 0;
        let sweep = 0;
        let touched = false;

        const paint = () => {
            layer.style.setProperty("--lx", `${now.x}px`);
            layer.style.setProperty("--ly", `${now.y}px`);
            layer.style.setProperty("--lr", `${now.r}px`);
        };

        const tick = () => {
            const k = reduce ? 1 : 0.18;
            now.x += (target.x - now.x) * k;
            now.y += (target.y - now.y) * k;
            now.r += (target.r - now.r) * k * 0.8;
            paint();
            const left = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) + Math.abs(target.r - now.r);
            frame = left > 0.4 ? requestAnimationFrame(tick) : 0;
        };

        const run = () => {
            if (!frame) frame = requestAnimationFrame(tick);
        };

        const move = (e: PointerEvent) => {
            const box = stage.getBoundingClientRect();
            target.x = e.clientX - box.left;
            target.y = e.clientY - box.top;
            target.r = RADIUS;
            if (now.r < 2) {
                now.x = target.x;
                now.y = target.y;
            }
            touched = true;
            cancelAnimationFrame(sweep);
            run();
        };

        const leave = () => {
            target.r = 0;
            run();
        };

        // The one unprompted pass: left to right across the name, then it closes.
        const timer = reduce
            ? 0
            : window.setTimeout(() => {
                  const { width, height } = stage.getBoundingClientRect();
                  const start = performance.now();
                  const step = (t: number) => {
                      if (touched) return;
                      const p = Math.min(1, Math.max(0, (t - start) / 2600));
                      const eased = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
                      now.x = width * (0.14 + 0.72 * eased);
                      now.y = height * 0.3;
                      now.r = RADIUS * Math.max(0, Math.min(1, p * 6, (1 - p) * 6));
                      paint();
                      if (p < 1) sweep = requestAnimationFrame(step);
                  };
                  sweep = requestAnimationFrame(step);
              }, 1100);

        stage.addEventListener("pointermove", move);
        stage.addEventListener("pointerdown", move);
        stage.addEventListener("pointerleave", leave);

        return () => {
            window.clearTimeout(timer);
            cancelAnimationFrame(frame);
            cancelAnimationFrame(sweep);
            stage.removeEventListener("pointermove", move);
            stage.removeEventListener("pointerdown", move);
            stage.removeEventListener("pointerleave", leave);
        };
    }, []);

    return (
        <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-[15]">
            <div
                className="absolute inset-0 bg-paper"
                style={{ clipPath: "circle(var(--lr, 0px) at var(--lx, 0px) var(--ly, 0px))" }}
            >
                <div className="absolute inset-0 bg-[linear-gradient(color-mix(in_oklab,var(--ink)_9%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklab,var(--ink)_9%,transparent)_1px,transparent_1px)] bg-[length:32px_32px]" />

                <HeroName letterClass="hero-hatch" />

                <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 1366 552"
                    preserveAspectRatio="xMidYMid slice"
                    fill="none"
                >
                    {WIRES.map((d) => (
                        <path key={d} d={d} className="hero-wire stroke-ink" strokeWidth="1.4" strokeDasharray="5 7" />
                    ))}
                    {NODES.map((n) => (
                        <g key={n.label}>
                            <rect
                                x={n.x}
                                y={n.y - 17}
                                width={n.label.length * 7.9 + 28}
                                height="34"
                                rx="4"
                                className="fill-paper stroke-accent"
                                strokeWidth="1.4"
                            />
                            <text x={n.x + 14} y={n.y + 4.5} className={`${mono.className} fill-ink`} fontSize="13">
                                {n.label}
                            </text>
                        </g>
                    ))}
                </svg>
            </div>

            {/* Rim of the lens */}
            <div
                className="absolute left-0 top-0 rounded-full border border-accent"
                style={{
                    width: "calc(var(--lr, 0px) * 2)",
                    height: "calc(var(--lr, 0px) * 2)",
                    transform:
                        "translate(calc(var(--lx, 0px) - var(--lr, 0px)), calc(var(--ly, 0px) - var(--lr, 0px)))",
                    opacity: "min(1, calc(var(--lr, 0px) / 40px))",
                }}
            />
        </div>
    );
}
