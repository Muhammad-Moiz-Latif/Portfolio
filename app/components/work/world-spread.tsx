import type { CSSProperties } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { serif } from "@/app/fonts";
import type { Project } from "@/app/data/projects";
import { groupStack } from "@/app/data/stack-layers";
import ProjectGallery from "../project-gallery";
import NextBand from "./next-band";
import ProjectTabs from "./project-tabs";
import ShotReveal from "./shot-reveal";

export type SpreadEnd = {
    href: string;
    lead: string;
    title: string;
    note?: string;
    world: { ground: string; ink: string; accent: string; onAccent: string };
    down?: boolean;
};

/** Background motif, drawn from what each product actually looks like. */
function Motif({ kind, flip }: { kind: Project["world"]["motif"]; flip: boolean }) {
    const base = "pointer-events-none absolute inset-0";

    if (kind === "blueprint") {
        return (
            <div
                aria-hidden
                className={base}
                style={{
                    backgroundImage:
                        "linear-gradient(color-mix(in oklab, var(--w-ink) 7%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--w-ink) 7%, transparent) 1px, transparent 1px)",
                    backgroundSize: "56px 56px",
                    maskImage: "linear-gradient(to bottom, #000 30%, transparent 95%)",
                }}
            />
        );
    }

    if (kind === "scan") {
        const ticks = Array.from({ length: 24 }, (_, i) => i);
        return (
            <svg
                aria-hidden
                className={`${base} h-full w-full`}
                viewBox="0 0 1440 900"
                preserveAspectRatio="none"
                fill="none"
                stroke="var(--w-accent)"
                style={flip ? { transform: "scaleX(-1)" } : undefined}
            >
                <path d="M40 110V70H80M1400 110V70H1360" strokeWidth="1.5" opacity="0.7" />
                {ticks.map((i) => (
                    <path
                        key={i}
                        d={`M14 ${120 + i * 30}h${i % 4 === 0 ? 18 : 9}`}
                        strokeWidth="1"
                        opacity="0.35"
                    />
                ))}
            </svg>
        );
    }

    if (kind === "lime") {
        // A whole disc, never cropped by the section: it sits behind the screenshot
        // frame like an orb behind a window, fully inside the spread.
        return (
            <div aria-hidden className={base}>
                <div
                    className={`absolute top-[7%] size-[min(36vw,520px)] rounded-full bg-(--w-accent) ${
                        flip ? "left-[5vw]" : "right-[5vw]"
                    }`}
                />
            </div>
        );
    }

    if (kind === "paper") {
        return (
            <div
                aria-hidden
                className={base}
                style={{
                    backgroundImage:
                        "radial-gradient(60% 70% at 85% 10%, color-mix(in oklab, var(--w-accent) 16%, transparent), transparent 70%), repeating-linear-gradient(to bottom, transparent 0, transparent 35px, color-mix(in oklab, var(--w-accent) 9%, transparent) 35px, color-mix(in oklab, var(--w-accent) 9%, transparent) 36px)",
                    maskImage: `linear-gradient(to ${flip ? "right" : "left"}, #000 20%, transparent 60%)`,
                }}
            />
        );
    }

    // wave: a static waveform along the base of the spread
    const bars = Array.from({ length: 96 }, (_, i) => {
        const h = 14 + Math.abs(Math.sin(i * 0.37) * 38 + Math.sin(i * 0.11) * 26);
        return { x: i * 15, h };
    });
    return (
        <svg
            aria-hidden
            className={`${base} h-full w-full`}
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
        >
            {bars.map((b) => (
                <rect
                    key={b.x}
                    x={b.x}
                    y={900 - b.h * 2.2}
                    width="7"
                    height={b.h * 2.2}
                    rx="3"
                    fill="var(--w-accent)"
                    opacity="0.13"
                />
            ))}
        </svg>
    );
}

/**
 * One project, one full spread, in that project's own world. Odd spreads put
 * the screenshots on the left, so the page zig-zags. The type voice and layout
 * are the constant frame; ground, ink, accent and motif change.
 */
export default function WorldSpread({
    project,
    flip,
    end,
}: {
    project: Project;
    /** Screenshots on the left, copy on the right. */
    flip: boolean;
    /** Band that closes the spread (painted in the next world). Omit for none. */
    end?: SpreadEnd;
}) {
    const w = project.world;
    const aspect = project.frameAspect ?? project.images[0].width / project.images[0].height;
    // Only wide screenshots bleed off the outer edge; squarer ones sit as a whole framed object.
    const bleeds = aspect >= 1.7;

    const vars = {
        "--w-ground": w.ground,
        "--w-ink": w.ink,
        "--w-accent": w.accent,
        "--w-on-accent": w.onAccent,
        "--w-accent-text": w.accentText,
    } as CSSProperties;

    const frameSide = bleeds
        ? flip
            ? "lg:rounded-l-none lg:border-l-0"
            : "lg:rounded-r-none lg:border-r-0"
        : "";

    return (
        <section
            id={`project-${project.number}`}
            style={vars}
            aria-labelledby={`project-${project.number}-title`}
            className="relative flex min-h-svh flex-col overflow-clip bg-(--w-ground) text-(--w-ink)"
        >
            <Motif kind={w.motif} flip={flip} />

            <div className="relative mx-auto flex w-full max-w-[1760px] flex-1 flex-col">
                <div
                    className={`grid flex-1 items-center gap-10 py-12 lg:gap-14 lg:py-16 ${
                        flip
                            ? "lg:grid-cols-[1fr_minmax(460px,0.44fr)]"
                            : "lg:grid-cols-[minmax(460px,0.44fr)_1fr]"
                    }`}
                >
                    {/* Copy */}
                    <div
                        className={`order-2 px-4 sm:px-8 ${
                            flip ? "lg:order-2 lg:pl-0 lg:pr-14" : "lg:order-1 lg:pl-14 lg:pr-0"
                        }`}
                    >
                        <h2
                            id={`project-${project.number}-title`}
                            className={`${serif.className} text-[clamp(3.25rem,5.4vw,6rem)] leading-[0.9] tracking-[-0.035em]`}
                        >
                            {project.name}
                            <span className="text-(--w-accent-text)">.</span>
                        </h2>
                        <p className="mt-3 text-sm text-(--w-ink)/65">
                            {project.category.toLowerCase()} · {project.year}
                        </p>

                        <p
                            className={`${serif.className} mt-6 max-w-[30ch] text-[clamp(1.25rem,1.7vw,1.55rem)] leading-[1.2] tracking-[-0.01em] text-(--w-ink)/80`}
                        >
                            {project.tagline}
                        </p>

                        <div className="mt-8">
                            <ProjectTabs
                                built={project.built}
                                engineering={project.engineering}
                                stack={groupStack(project.stack)}
                            />
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a
                                href={project.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex h-12 items-center gap-3 rounded-full bg-(--w-accent) pl-6 pr-5 text-sm font-semibold text-(--w-on-accent) transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
                            >
                                View live
                                <FiArrowUpRight
                                    aria-hidden
                                    className="text-lg transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5"
                                />
                            </a>

                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 items-center gap-2 rounded-full border border-(--w-ink)/30 px-5 text-sm font-semibold transition-[transform,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] [@media(hover:hover)]:hover:border-(--w-ink)"
                            >
                                <FiGithub aria-hidden />
                                Source
                            </a>
                        </div>

                        {project.deployed && (
                            <p className="mt-5 text-sm text-(--w-ink)/60">{project.deployed}</p>
                        )}
                    </div>

                    {/* Screenshots — bleed off the outer edge on desktop */}
                    <div
                        className={`order-1 min-w-0 px-4 sm:px-8 lg:px-0 ${
                            flip ? "lg:order-1" : "lg:order-2"
                        }`}
                    >
                        <ShotReveal fromRight={flip}>
                            <div
                                className={flip ? "lg:mr-auto" : "lg:ml-0"}
                                style={{ maxWidth: `calc(76svh * ${aspect.toFixed(3)})` }}
                            >
                                <ProjectGallery
                                    images={project.images}
                                    captions={project.captions}
                                    aspect={aspect}
                                    name={project.name}
                                    alt={project.imageAlt}
                                    sizes="(min-width: 1024px) 56vw, 100vw"
                                    stripClassName={bleeds ? (flip ? "lg:pl-14" : "lg:pr-14") : ""}
                                    className={`rounded-lg border border-(--w-ink)/15 shadow-[0_28px_60px_-24px_rgb(0_0_0/0.4)] ${frameSide}`}
                                />
                            </div>
                        </ShotReveal>
                    </div>
                </div>

                {end && (
                    <NextBand
                        href={end.href}
                        lead={end.lead}
                        title={end.title}
                        note={end.note}
                        world={end.world}
                        down={end.down}
                    />
                )}
            </div>
        </section>
    );
}
