"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiAward, FiBookOpen, FiBriefcase, FiCpu, FiTool } from "react-icons/fi";
import { serif } from "@/app/fonts";
import { MotionReveal } from "./motion";

type Stop = {
    period: string;
    /** Painted large across the road from the story. */
    mark: string;
    title: string;
    organization: string;
    description: string;
    Icon: IconType;
    links?: { label: string; href: string }[];
};

const stops: Stop[] = [
    {
        period: "2022 — 26",
        mark: "2022",
        title: "B.S. Computer Science",
        organization: "COMSATS University Islamabad",
        description:
            "Completed a Computer Science degree with a focus on software engineering, databases, systems, and application development.",
        Icon: FiBookOpen,
    },
    {
        period: "2024 — 26",
        mark: "2024",
        title: "University Hackathons",
        organization: "Runner-up",
        description:
            "Competed in university hackathons as part of a team and finished as runner-up.",
        Icon: FiAward,
    },
    {
        period: "2025 — 26",
        mark: "2025",
        title: "Product Engineering",
        organization: "Self-directed",
        description:
            "Built and deployed full-stack products independently, including Gizmo and PostVault, plus smaller apps like CashTrack, Axion and Movielyzer.",
        Icon: FiTool,
        links: [
            { label: "Gizmo", href: "#project-02" },
            { label: "PostVault", href: "#project-03" },
        ],
    },
    {
        period: "Final year",
        mark: "Final year",
        title: "Lessonix",
        organization: "Final Year Project",
        description:
            "AI-powered learning platform that turns videos and documents into quizzes, coding tasks and feedback. Built with Muhammad Aftab, supervised by Mr. Amir Shabir Pare.",
        Icon: FiCpu,
    },
    {
        period: "Jul — Aug 2026",
        mark: "2026",
        title: "Full Stack Development Intern",
        organization: "Zynvex Solutions",
        description:
            "Moved long-running jobs off the API with BullMQ and Redis, and scaled real-time WebSocket collaboration across server instances on DevFlow, in an Agile team.",
        Icon: FiBriefcase,
        links: [{ label: "DevFlow", href: "#project-01" }],
    },
];

type Point = { x: number; y: number };

/** Each leg leaves a stop heading straight down and arrives the same way. */
function roadThrough(points: Point[]) {
    return points.reduce((d, p, i) => {
        if (i === 0) return `M${p.x} ${p.y}`;
        const from = points[i - 1];
        const mid = (from.y + p.y) / 2;
        return `${d}C${from.x} ${mid} ${p.x} ${mid} ${p.x} ${p.y}`;
    }, "");
}

export default function Experience() {
    const map = useRef<HTMLDivElement>(null);
    const nodes = useRef<(HTMLSpanElement | null)[]>([]);
    const finish = useRef<HTMLSpanElement>(null);
    const lit = useRef<SVGPathElement>(null);
    const head = useRef<HTMLSpanElement>(null);
    const [road, setRoad] = useState<{ d: string; w: number; h: number; ys: number[] }>({
        d: "",
        w: 0,
        h: 0,
        ys: [],
    });
    const [reached, setReached] = useState(0);

    // Lay the road through wherever the stops actually landed.
    useEffect(() => {
        const box = map.current;
        if (!box) return;

        const measure = () => {
            // Layout offsets, so reveal transforms never bend the road.
            const centre = (el: HTMLElement): Point => {
                let x = el.offsetWidth / 2;
                let y = el.offsetHeight / 2;
                let node: HTMLElement | null = el;
                while (node && node !== box) {
                    x += node.offsetLeft;
                    y += node.offsetTop;
                    node = node.offsetParent as HTMLElement | null;
                }
                // the stop markers are pulled back by half their width on wide screens
                const shift = parseFloat(getComputedStyle(el).translate) || 0;
                if (shift) x -= el.offsetWidth / 2;
                return { x: Math.round(x), y: Math.round(y) };
            };
            const points = nodes.current.filter((n) => n !== null).map(centre);
            if (!points.length || !finish.current) return;
            const end = centre(finish.current);
            setRoad({
                d: roadThrough([{ x: points[0].x, y: 0 }, ...points, end]),
                w: box.offsetWidth,
                h: box.offsetHeight,
                ys: points.map((p) => p.y),
            });
        };

        const observer = new ResizeObserver(measure);
        observer.observe(box);
        return () => observer.disconnect();
    }, []);

    // Drive the lit road so its tip stays a little below the middle of the screen.
    useEffect(() => {
        const box = map.current;
        const path = lit.current;
        const tip = head.current;
        if (!box || !path || !tip || !road.d) return;

        const total = path.getTotalLength();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let frame = 0;

        const draw = () => {
            frame = 0;
            const goal = reduce
                ? road.h
                : window.innerHeight * 0.64 - box.getBoundingClientRect().top;
            // y only ever increases along the road, so search for the length that reaches it
            let lo = 0;
            let hi = total;
            for (let i = 0; i < 22; i++) {
                const mid = (lo + hi) / 2;
                if (path.getPointAtLength(mid).y < goal) lo = mid;
                else hi = mid;
            }
            const point = path.getPointAtLength(lo);
            path.style.strokeDasharray = `${lo} ${total + 10}`;
            path.style.opacity = lo > 1 ? "1" : "0";
            tip.style.transform = `translate(${point.x}px, ${point.y}px)`;
            tip.style.opacity = lo > 1 && lo < total - 1 ? "1" : "0";
            setReached(road.ys.filter((y) => goal >= y - 4).length);
        };

        const queue = () => {
            if (!frame) frame = requestAnimationFrame(draw);
        };

        queue();
        window.addEventListener("scroll", queue, { passive: true });
        window.addEventListener("resize", queue);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", queue);
            window.removeEventListener("resize", queue);
        };
    }, [road]);

    return (
        <section id="experience" className="relative overflow-x-clip bg-paper text-ink">
            <div className="mx-auto w-full max-w-[1440px] px-4 pt-16 sm:px-8 lg:px-14 lg:pt-20">
                <MotionReveal className="grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
                    <h2
                        className={`${serif.className} text-[clamp(2.75rem,min(5.4vw,10.5vh),6rem)] leading-[0.9] tracking-[-0.03em]`}
                    >
                        Started with learning.
                        <span className="block text-ink/60">
                            Stayed for the <em className="text-accent">building.</em>
                        </span>
                    </h2>
                    <p className="max-w-[50ch] pb-1 text-[15px] leading-6 text-ink/70 tall:text-base tall:leading-7">
                        I&apos;m at the beginning of my professional career, but
                        I&apos;ve spent the last few years deliberately pushing
                        beyond tutorials and small exercises into complete systems.
                    </p>
                </MotionReveal>

                <div ref={map} className="relative mt-6 pb-16 lg:pb-20">
                    {/* The road */}
                    <svg
                        aria-hidden
                        width={road.w}
                        height={road.h}
                        fill="none"
                        className="pointer-events-none absolute left-0 top-0 overflow-visible"
                    >
                        <path d={road.d} className="stroke-surface" strokeWidth="24" strokeLinecap="round" />
                        <path d={road.d} className="stroke-ink/35" strokeWidth="1.5" strokeDasharray="6 10" />
                        <path
                            ref={lit}
                            d={road.d}
                            className="stroke-accent"
                            strokeWidth="5"
                            strokeLinecap="round"
                            style={{ opacity: 0 }}
                        />
                    </svg>
                    {/* The tip of the lit road */}
                    <span ref={head} aria-hidden className="pointer-events-none absolute left-0 top-0 z-10 opacity-0">
                        <span className="absolute -left-2 -top-2 size-4 rounded-full bg-ink ring-4 ring-accent" />
                    </span>

                    <ol className="pt-14">
                        {stops.map((s, i) => {
                            const on = i < reached;
                            const left = i % 2 === 0;
                            return (
                                <li
                                    key={s.title}
                                    style={{ "--node": left ? "57%" : "43%" } as CSSProperties}
                                    className="relative min-h-[220px] pl-20 lg:min-h-[250px] lg:pl-0"
                                >
                                    <span
                                        ref={(el) => {
                                            nodes.current[i] = el;
                                        }}
                                        aria-hidden
                                        className={`absolute left-0 top-0 z-20 flex size-14 items-center justify-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] lg:left-(--node) lg:-translate-x-1/2 ${
                                            on
                                                ? "border-accent bg-accent text-paper shadow-[0_14px_30px_-10px_var(--accent)]"
                                                : "border-ink/30 bg-paper text-ink/60"
                                        }`}
                                    >
                                        <s.Icon className="size-6" />
                                    </span>

                                    {/* The year, across the road from the story */}
                                    <span
                                        aria-hidden
                                        className={`${serif.className} absolute -top-5 hidden whitespace-nowrap leading-none tracking-[-0.03em] transition-[color,transform] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] lg:block ${
                                            left ? "left-[65%]" : "right-[65%]"
                                        } ${s.mark.length > 4 ? "text-[clamp(3.5rem,7vw,6rem)] italic" : "text-[clamp(5rem,11vw,10rem)]"} ${
                                            on ? "translate-y-0 text-accent" : "translate-y-4 text-ink/15"
                                        }`}
                                    >
                                        {s.mark}
                                    </span>

                                    <div
                                        className={`pb-10 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] lg:w-[40%] ${
                                            left ? "lg:text-right" : "lg:ml-[60%]"
                                        } ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-45"}`}
                                    >
                                        <p className="text-sm font-semibold tabular-nums text-accent">{s.period}</p>
                                        <h3
                                            className={`${serif.className} mt-1 text-[clamp(1.9rem,3vw,2.9rem)] leading-[1] tracking-[-0.02em]`}
                                        >
                                            {s.title}
                                        </h3>
                                        <p className="mt-1.5 text-[15px] font-medium text-ink/65">{s.organization}</p>
                                        <p
                                            className={`mt-3 max-w-[48ch] text-[15px] leading-6 text-ink/80 ${left ? "lg:ml-auto" : ""}`}
                                        >
                                            {s.description}
                                        </p>
                                        {s.links && (
                                            <ul className={`mt-2 flex flex-wrap gap-6 ${left ? "lg:justify-end" : ""}`}>
                                                {s.links.map((link) => (
                                                    <li key={link.href}>
                                                        <a
                                                            href={link.href}
                                                            className="group inline-flex h-11 items-center gap-2 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-8"
                                                        >
                                                            See {link.label}
                                                            <FiArrowUpRight
                                                                aria-hidden
                                                                className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                                                            />
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    {/* Where the road is heading */}
                    <div className="relative pl-20 lg:pl-0 lg:text-center">
                        <span ref={finish} aria-hidden className="absolute left-7 top-0 size-px lg:left-1/2" />
                        <p
                            className={`${serif.className} pt-5 text-[clamp(2.25rem,4.5vw,4rem)] italic leading-none tracking-[-0.02em]`}
                        >
                            Still <span className="text-accent">building.</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
