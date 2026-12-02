import type { ReactNode } from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { serif } from "@/app/fonts";
import type { Project } from "@/app/data/projects";
import NextBand from "./next-band";
import WorkPanels from "./work-panels";

/**
 * Opens the work section: a title, one line of context, and a panel per
 * project. It ends in a band painted in the first project's world
 * that pitches it, so the next screen is the reveal.
 */
export default function WorkIntro({
    projects,
    title,
    blurb,
    as: Heading = "h2",
    after,
    underNav = false,
}: {
    projects: Project[];
    title: ReactNode;
    blurb: string;
    as?: "h1" | "h2";
    /** Optional extra link under the blurb (e.g. "More projects"). */
    after?: { href: string; label: string };
    /** The intro sits directly under the site header, so both share one screen. */
    underNav?: boolean;
}) {
    const first = projects[0];

    return (
        <section
            id="work-intro"
            className={`flex flex-col bg-paper text-ink ${
                underNav
                    ? "min-h-[calc(100svh-var(--nav-h))] lg:h-[calc(100svh-var(--nav-h))] lg:min-h-[500px]"
                    : "min-h-dvh lg:h-svh lg:min-h-[560px]"
            }`}
        >
            <div className="mx-auto flex min-h-0 w-full max-w-[1760px] flex-1 flex-col gap-5 px-4 py-6 sm:px-8 lg:px-14 lg:py-5 tall:gap-8 tall:py-10">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                    <Heading
                        className={`${serif.className} text-[clamp(3rem,min(6.4vw,12vh),7rem)] leading-[0.88] tracking-[-0.03em]`}
                    >
                        {title}
                    </Heading>
                    <div className="max-w-[46ch] lg:pb-1">
                        <p className="text-[15px] leading-6 text-ink/75 tall:text-lg tall:leading-8">{blurb}</p>
                        {after && (
                            <Link
                                href={after.href}
                                className="mt-1 inline-flex h-9 items-center gap-2 text-sm font-semibold text-accent"
                            >
                                {after.label}
                                <FiArrowUpRight aria-hidden />
                            </Link>
                        )}
                    </div>
                </div>

                <WorkPanels projects={projects} />
            </div>

            <NextBand
                href={`#project-${first.number}`}
                lead="Start with"
                title={first.teaser.pitch}
                note={first.teaser.hook}
                world={first.world}
                down
            />
        </section>
    );
}
