import type { ReactNode } from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { serif } from "@/app/fonts";
import type { Project } from "@/app/data/projects";
import NextBand from "./next-band";

/**
 * Opens the work section on its own ground: a title, one line of context, and
 * an index of the projects. It ends in a band painted in the first project's
 * world, so the page eases into DevFlow instead of cutting to it.
 */
export default function WorkIntro({
    projects,
    title,
    blurb,
    as: Heading = "h2",
    after,
}: {
    projects: Project[];
    title: ReactNode;
    blurb: string;
    as?: "h1" | "h2";
    /** Optional extra link under the index (e.g. "See all five"). */
    after?: { href: string; label: string };
}) {
    const first = projects[0];

    return (
        <section id="work-intro" className="bg-paper text-ink">
            <div className="mx-auto max-w-[1760px] px-4 pb-14 pt-16 sm:px-8 lg:px-14 lg:pb-20 lg:pt-24">
                <div className="grid gap-12 lg:grid-cols-[1fr_minmax(420px,0.5fr)] lg:items-end lg:gap-20">
                    <div>
                        <Heading
                            className={`${serif.className} text-[clamp(3.25rem,7vw,6rem)] leading-[0.9] tracking-[-0.035em]`}
                        >
                            {title}
                        </Heading>
                        <p className="mt-6 max-w-[44ch] text-lg leading-8 text-ink/70">{blurb}</p>
                    </div>

                    <ol className="border-t border-ink/15">
                        {projects.map((p) => (
                            <li key={p.number}>
                                <a
                                    href={`#project-${p.number}`}
                                    className="group flex min-h-14 items-center gap-4 border-b border-ink/15 py-3 transition-colors duration-150"
                                >
                                    <span
                                        aria-hidden
                                        className="size-3 shrink-0 rounded-full border border-ink/40"
                                        style={{ background: p.world.accent }}
                                    />
                                    <span
                                        className={`${serif.className} text-[1.75rem] leading-none tracking-[-0.02em] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-1.5`}
                                    >
                                        {p.name}
                                    </span>
                                    <span className="ml-auto hidden text-sm text-ink/60 sm:block">
                                        {p.category.toLowerCase()}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ol>
                </div>

                {after && (
                    <Link
                        href={after.href}
                        className="mt-8 inline-flex h-11 items-center gap-2 text-sm font-semibold text-accent"
                    >
                        {after.label}
                        <FiArrowUpRight aria-hidden />
                    </Link>
                )}
            </div>

            <NextBand
                href={`#project-${first.number}`}
                lead="Start with"
                title={first.name}
                note={first.tagline}
                world={first.world}
                down
            />
        </section>
    );
}
