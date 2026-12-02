"use client";

import { useId, useState } from "react";
import type { KeyboardEvent } from "react";
import { FiCheck, FiChevronRight } from "react-icons/fi";
import type { StackGroup } from "@/app/data/stack-layers";
import { TECH_ICONS } from "@/app/data/tech-icons";

type Props = {
    built: string[];
    engineering: string[];
    stack: StackGroup[];
    /** Where it is hosted; shown under "How it's built". */
    deployed?: string;
};

const TABS = ["What it does", "How it's built", "Stack"] as const;

/**
 * One compact panel instead of three stacked lists. All panels share one grid
 * cell, so the column never changes height when you switch tabs.
 */
export default function ProjectTabs({ built, engineering, stack, deployed }: Props) {
    const [active, setActive] = useState(0);
    const id = useId();

    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const next = (active + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
        setActive(next);
        document.getElementById(`${id}-tab-${next}`)?.focus();
    };

    return (
        <div className="max-w-[60ch]">
            <div
                role="tablist"
                aria-label="Project details"
                onKeyDown={onKeyDown}
                className="flex gap-1 border-b border-(--w-ink)/20"
            >
                {TABS.map((label, i) => {
                    const on = i === active;
                    return (
                        <button
                            key={label}
                            id={`${id}-tab-${i}`}
                            role="tab"
                            type="button"
                            aria-selected={on}
                            aria-controls={`${id}-panel-${i}`}
                            tabIndex={on ? 0 : -1}
                            onClick={() => setActive(i)}
                            className={`relative h-11 px-3 text-sm font-semibold transition-colors duration-150 first:pl-0 ${
                                on ? "text-(--w-ink)" : "text-(--w-ink)/60 [@media(hover:hover)]:hover:text-(--w-ink)"
                            }`}
                        >
                            {label}
                            <span
                                aria-hidden
                                className={`absolute inset-x-0 -bottom-px h-0.5 bg-(--w-ink) transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                                    on ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0"
                                }`}
                            />
                        </button>
                    );
                })}
            </div>

            <div className="mt-3 grid tall:mt-5">
                <ul
                    id={`${id}-panel-0`}
                    role="tabpanel"
                    aria-labelledby={`${id}-tab-0`}
                    className={`col-start-1 row-start-1 grid content-start gap-1.5 tall:gap-3 ${active === 0 ? "" : "invisible"}`}
                    aria-hidden={active !== 0}
                >
                    {built.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-5 text-(--w-ink)/85 tall:text-[15px] tall:leading-6">
                            <FiCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-(--w-accent-text) tall:mt-1" />
                            {item}
                        </li>
                    ))}
                </ul>

                <ul
                    id={`${id}-panel-1`}
                    role="tabpanel"
                    aria-labelledby={`${id}-tab-1`}
                    className={`col-start-1 row-start-1 grid content-start gap-2 tall:gap-3 ${active === 1 ? "" : "invisible"}`}
                    aria-hidden={active !== 1}
                >
                    {engineering.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-5 text-(--w-ink)/85 tall:text-[15px] tall:leading-6">
                            <FiChevronRight aria-hidden className="mt-0.5 size-4 shrink-0 text-(--w-accent-text) tall:mt-1" />
                            {item}
                        </li>
                    ))}
                    {deployed && (
                        <li className="pl-6.5 text-sm text-(--w-ink)/60">{deployed}</li>
                    )}
                </ul>

                <div
                    id={`${id}-panel-2`}
                    role="tabpanel"
                    aria-labelledby={`${id}-tab-2`}
                    className={`col-start-1 row-start-1 grid content-start gap-2 tall:gap-3.5 ${active === 2 ? "" : "invisible"}`}
                    aria-hidden={active !== 2}
                >
                    {stack.map((group) => (
                        <div key={group.layer} className="grid gap-1.5 sm:grid-cols-[6.5rem_1fr] sm:items-baseline">
                            <p className="text-sm font-semibold text-(--w-ink)/60">{group.layer}</p>
                            <ul className="flex flex-wrap gap-1.5">
                                {group.items.map((tech) => {
                                    const Icon = TECH_ICONS[tech];
                                    return (
                                        <li
                                            key={tech}
                                            className="inline-flex items-center gap-1.5 rounded-full border border-(--w-ink)/25 px-2.5 py-0.5 text-[13px] font-medium text-(--w-ink)/90 tall:px-3 tall:py-1 tall:text-sm"
                                        >
                                            {Icon && <Icon aria-hidden className="size-3.5 shrink-0 text-(--w-accent-text)" />}
                                            {tech}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
