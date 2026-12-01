"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import type { Project } from "@/app/data/projects";

type RailProject = Pick<Project, "number" | "name" | "category" | "year" | "world">;

/**
 * Sticky rail that sits over the spreads. It takes on the colours of whichever
 * project world is crossing the middle of the viewport, so the page itself
 * visibly changes world as you scroll. Each chip jumps to its spread.
 */
export default function WorkRail({ projects }: { projects: RailProject[] }) {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const nodes = projects
            .map((p) => document.getElementById(`project-${p.number}`))
            .filter((n): n is HTMLElement => n !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    const idx = nodes.indexOf(entry.target as HTMLElement);
                    if (idx >= 0) setActive(idx);
                }
            },
            // A thin band across the middle of the viewport decides the active world.
            { rootMargin: "-45% 0px -54% 0px" },
        );

        nodes.forEach((n) => observer.observe(n));
        return () => observer.disconnect();
    }, [projects]);

    const current = projects[active];
    const w = current.world;
    const style = {
        "--w-ground": w.ground,
        "--w-ink": w.ink,
        "--w-accent": w.accent,
    } as CSSProperties;

    return (
        <div
            style={style}
            className="sticky top-0 z-30 border-b border-(--w-ink)/15 bg-(--w-ground) text-(--w-ink) transition-colors duration-[350ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        >
            <nav
                aria-label="Projects"
                className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-14"
            >
                <p className="hidden min-w-0 flex-1 truncate text-sm opacity-70 lg:block">
                    {current.category.toLowerCase()} · {current.year}
                </p>

                <ul className="flex flex-1 items-center justify-start gap-0 lg:flex-none lg:justify-center lg:gap-2">
                    {projects.map((p, i) => {
                        const on = i === active;
                        return (
                            <li key={p.number}>
                                <a
                                    href={`#project-${p.number}`}
                                    aria-current={on ? "location" : undefined}
                                    aria-label={p.name}
                                    className="group flex h-11 items-center gap-2 rounded-full px-2.5 text-sm font-medium transition-opacity duration-200 sm:px-3"
                                    style={{ opacity: on ? 1 : 0.72 }}
                                >
                                    <span
                                        aria-hidden
                                        className="size-3 shrink-0 rounded-full border-[1.5px] border-(--w-ink)/55 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-active:scale-90"
                                        style={{
                                            background: p.world.accent,
                                            transform: on ? "scale(1.25)" : undefined,
                                        }}
                                    />
                                    <span className={on ? "inline" : "hidden sm:inline"}>
                                        {p.name}
                                    </span>
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <Link
                    id="work-cta"
                    href="/#contact"
                    className="inline-flex h-11 shrink-0 items-center rounded-full bg-(--w-ink) px-4 text-sm font-semibold text-(--w-ground) transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] lg:ml-auto"
                >
                    <span className="hidden sm:inline">Start a conversation</span>
                    <span className="sm:hidden">Contact</span>
                </Link>
            </nav>
        </div>
    );
}
