"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { FiArrowDown } from "react-icons/fi";
import { serif } from "@/app/fonts";
import type { Project } from "@/app/data/projects";
import PanelMotif from "./panel-motif";

/**
 * The index of the work: one panel per project in its own colours and motif,
 * led by the problem it tackles, so the screens stay a reveal. The panel under
 * the pointer opens up.
 */
export default function WorkPanels({ projects }: { projects: Project[] }) {
    const [open, setOpen] = useState(0);
    const many = projects.length > 3;

    return (
        <ol className="flex min-h-0 flex-1 flex-col gap-2 lg:flex-row">
            {projects.map((p, i) => {
                const on = i === open;
                const vars = {
                    "--p-ground": p.world.ground,
                    "--p-ink": p.world.ink,
                    "--p-accent": p.world.accent,
                    "--p-on-accent": p.world.onAccent,
                    "--grow": on ? 1.55 : 1,
                } as CSSProperties;

                return (
                    <li
                        key={p.number}
                        style={vars}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                        className="h-[260px] min-w-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] lg:h-auto lg:min-h-0 lg:basis-0 lg:grow-(--grow)"
                    >
                        <a
                            href={`#project-${p.number}`}
                            onFocus={() => setOpen(i)}
                            className="relative flex h-full flex-col overflow-hidden rounded-lg border border-ink/15 bg-(--p-ground) text-(--p-ink)"
                        >
                            <PanelMotif kind={p.world.motif} compact={many} />

                            {/* A fixed measure, so the sentence never re-wraps while the panel moves */}
                            <span
                                className={`${serif.className} relative box-content block max-w-[13ch] text-balance pt-5 leading-[0.98] tracking-[-0.02em] tall:pt-8 ${
                                    many
                                        ? "px-5 text-[clamp(1.6rem,min(2.25vw,5vh),2.75rem)]"
                                        : "px-6 text-[clamp(2rem,min(3.4vw,6.8vh),3.75rem)]"
                                }`}
                            >
                                {p.challenge}
                            </span>

                            <span className={`relative mt-auto block pb-5 ${many ? "px-5" : "px-6"}`}>
                                <span
                                    className={`${serif.className} block leading-none tracking-[-0.02em] ${
                                        many
                                            ? "text-[clamp(1.5rem,min(2.15vw,4.4vh),2.5rem)]"
                                            : "text-[clamp(1.6rem,min(2.6vw,5vh),2.5rem)]"
                                    }`}
                                >
                                    {p.name}
                                </span>
                                <span className="mt-1 line-clamp-2 min-h-8 max-w-[26ch] text-[13px] leading-4 text-(--p-ink)/75">
                                    {p.category.toLowerCase()}
                                </span>
                            </span>

                            <span
                                aria-hidden
                                className={`absolute bottom-6 right-4 flex size-11 items-center justify-center rounded-full bg-(--p-accent) text-(--p-on-accent) ring-1 ring-(--p-ink)/20 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                                    on ? "opacity-100" : "lg:scale-75 lg:opacity-0"
                                }`}
                            >
                                <FiArrowDown />
                            </span>
                        </a>
                    </li>
                );
            })}
        </ol>
    );
}
