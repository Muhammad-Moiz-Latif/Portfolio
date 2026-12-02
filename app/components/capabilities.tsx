"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaCss3Alt, FaHtml5 } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import {
    SiCloudflare,
    SiCloudinary,
    SiDocker,
    SiDrizzle,
    SiExpress,
    SiFramer,
    SiGit,
    SiGithub,
    SiGoogle,
    SiJavascript,
    SiJsonwebtokens,
    SiMongodb,
    SiMui,
    SiNextdotjs,
    SiNodedotjs,
    SiPostgresql,
    SiPostman,
    SiPrisma,
    SiReact,
    SiReacthookform,
    SiReactquery,
    SiRedis,
    SiRedux,
    SiResend,
    SiShadcnui,
    SiStripe,
    SiTailwindcss,
    SiTypescript,
    SiVercel,
    SiZod,
} from "react-icons/si";
import {
    TbAccessible,
    TbApi,
    TbArrowsExchange,
    TbChartBar,
    TbGauge,
    TbListCheck,
    TbMailForward,
    TbRefresh,
    TbStack2,
} from "react-icons/tb";
import { serif } from "@/app/fonts";
import { MotionReveal } from "./motion";

type Layer = "Frontend" | "Backend" | "Data" | "Integrations" | "Delivery";
type Tool = { name: string; Icon: IconType; layer: Layer };

const tool = (layer: Layer, list: [string, IconType][]): Tool[] =>
    list.map(([name, Icon]) => ({ name, Icon, layer }));

const tools: Tool[] = [
    ...tool("Frontend", [
        ["HTML5", FaHtml5],
        ["CSS3", FaCss3Alt],
        ["JavaScript", SiJavascript],
        ["TypeScript", SiTypescript],
        ["React", SiReact],
        ["Next.js", SiNextdotjs],
        ["Redux Toolkit", SiRedux],
        ["Zustand", TbStack2],
        ["React Query", SiReactquery],
        ["React Hook Form", SiReacthookform],
        ["Zod", SiZod],
        ["Tailwind", SiTailwindcss],
        ["Framer Motion", SiFramer],
        ["Material UI", SiMui],
        ["Shadcn", SiShadcnui],
        ["Recharts", TbChartBar],
    ]),
    ...tool("Backend", [
        ["Node.js", SiNodedotjs],
        ["Express", SiExpress],
        ["REST APIs", TbApi],
        ["WebSockets", TbArrowsExchange],
        ["JWT", SiJsonwebtokens],
        ["Google OAuth", SiGoogle],
        ["BullMQ", TbListCheck],
    ]),
    ...tool("Data", [
        ["PostgreSQL", SiPostgresql],
        ["MongoDB", SiMongodb],
        ["Redis", SiRedis],
        ["Prisma", SiPrisma],
        ["Drizzle ORM", SiDrizzle],
    ]),
    ...tool("Integrations", [
        ["Stripe", SiStripe],
        ["Cloudinary", SiCloudinary],
        ["Cloudflare", SiCloudflare],
        ["Nodemailer", TbMailForward],
        ["Resend", SiResend],
    ]),
    ...tool("Delivery", [
        ["Docker", SiDocker],
        ["Vercel", SiVercel],
        ["Git", SiGit],
        ["GitHub", SiGithub],
        ["Postman", SiPostman],
        ["Agile / Scrum", TbRefresh],
        ["Web Performance", TbGauge],
        ["Accessibility", TbAccessible],
    ]),
];

const LAYERS: { name: Layer; does: string }[] = [
    { name: "Frontend", does: "what people see and touch" },
    { name: "Backend", does: "logic, auth and real-time" },
    { name: "Data", does: "where the truth is kept" },
    { name: "Integrations", does: "payments, media and mail" },
    { name: "Delivery", does: "shipping it and keeping it good" },
];

const PRESETS: Record<string, string[]> = {
    MERN: ["MongoDB", "Express", "React", "Node.js"],
    "Next.js": ["Next.js", "React", "TypeScript"],
};

/**
 * The whole stack as a cross-section of a product, from the screen down to
 * shipping. Every layer is labelled and visible without touching anything; a
 * single pass lights them in order the first time the section is seen.
 */
export default function Capabilities() {
    const section = useRef<HTMLElement>(null);
    const [pass, setPass] = useState<number | null>(null);
    const [hover, setHover] = useState<number | null>(null);
    const [locked, setLocked] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        const node = section.current;
        if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timers: number[] = [];
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                LAYERS.forEach((_, i) => {
                    timers.push(window.setTimeout(() => setPass(i), 350 + i * 420));
                });
                timers.push(window.setTimeout(() => setPass(null), 350 + LAYERS.length * 420 + 250));
            },
            { threshold: 0.55 },
        );
        observer.observe(node);
        return () => {
            observer.disconnect();
            timers.forEach(window.clearTimeout);
        };
    }, []);

    const preset = preview ?? locked;
    const litRow = preset ? null : (hover ?? pass);

    return (
        <section
            ref={section}
            id="capabilities"
            className="relative flex min-h-dvh overflow-x-clip bg-paper text-ink lg:h-svh lg:min-h-[600px]"
        >
            <div className="mx-auto flex w-full max-w-[1600px] flex-col justify-center px-4 py-12 sm:px-8 lg:px-14 lg:py-4">
                <MotionReveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-3 tall:pb-7">
                    <h2
                        className={`${serif.className} text-[clamp(2.6rem,min(4.4vw,8vh),5rem)] leading-[0.9] tracking-[-0.03em]`}
                    >
                        What I <span className="text-ink/60">work with.</span>
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                        <div role="group" aria-label="Highlight a usual stack" className="flex items-center gap-2">
                            <span className="mr-1 text-ink/60">Usual stacks</span>
                            {Object.keys(PRESETS).map((label) => (
                                <button
                                    key={label}
                                    type="button"
                                    aria-pressed={locked === label}
                                    onClick={() => setLocked((v) => (v === label ? null : label))}
                                    onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(label)}
                                    onPointerLeave={() => setPreview(null)}
                                    onFocus={() => setPreview(label)}
                                    onBlur={() => setPreview(null)}
                                    className={`h-11 rounded-full border px-4 font-semibold transition-colors duration-150 ${
                                        preset === label ? "border-accent bg-accent text-paper" : "border-ink/25"
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        <Link href="/#contact" className="group inline-flex h-11 items-center gap-2 font-semibold text-accent">
                            Build something with me
                            <FiArrowUpRight
                                aria-hidden
                                className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>
                </MotionReveal>

                <div className="border-t border-ink/15">
                    {LAYERS.map((layer, row) => {
                        const on = litRow === row;
                        const faded = litRow !== null && !on;
                        return (
                            <div
                                key={layer.name}
                                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(row)}
                                onPointerLeave={() => setHover(null)}
                                className={`grid gap-3 border-b border-ink/15 py-3 transition-colors duration-300 lg:grid-cols-[minmax(230px,290px)_1fr] lg:items-center lg:gap-6 lg:py-[min(2.1vh,1.5rem)] ${
                                    on ? "bg-surface" : ""
                                }`}
                            >
                                <div className="lg:pl-4">
                                    <h3
                                        className={`${serif.className} text-[clamp(1.7rem,min(2.5vw,4.6vh),2.6rem)] leading-none tracking-[-0.02em] transition-colors duration-300 ${
                                            on ? "text-accent" : "text-ink"
                                        }`}
                                    >
                                        {layer.name}
                                    </h3>
                                    <p className="mt-0.5 text-[13px] leading-5 text-ink/60 tall:mt-1 tall:text-sm">{layer.does}</p>
                                </div>

                                <ul className="grid grid-cols-3 gap-y-2 sm:grid-cols-4 lg:grid-cols-8 lg:gap-y-[min(1.8vh,1.25rem)]">
                                    {tools
                                        .filter((t) => t.layer === layer.name)
                                        .map((t) => {
                                            const inPreset = preset ? PRESETS[preset].includes(t.name) : false;
                                            const dim = preset ? !inPreset : false;
                                            const lit = on || inPreset;
                                            return (
                                                <li
                                                    key={t.name}
                                                    className={`group flex flex-col items-center gap-1 px-0.5 text-center transition-opacity duration-300 tall:gap-2 ${
                                                        dim ? "opacity-25" : faded ? "opacity-55" : ""
                                                    }`}
                                                >
                                                    <t.Icon
                                                        aria-hidden
                                                        className={`size-[clamp(22px,4vh,32px)] transition-[color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:text-accent ${
                                                            lit ? "text-accent" : "text-ink"
                                                        }`}
                                                    />
                                                    <span className="text-xs leading-4 text-ink/80 tall:text-[13px]">{t.name}</span>
                                                </li>
                                            );
                                        })}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
