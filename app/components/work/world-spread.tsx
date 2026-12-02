import type { CSSProperties, ReactNode } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { serif } from "@/app/fonts";
import type { Project } from "@/app/data/projects";
import { groupStack } from "@/app/data/stack-layers";
import ProjectGallery from "../project-gallery";
import ProjectTabs from "./project-tabs";
import ShotReveal from "./shot-reveal";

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
                    className={`absolute top-[5%] size-[min(34vw,60vh,520px)] rounded-full bg-(--w-accent) ${
                        flip ? "left-[2vw]" : "right-[2vw]"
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
                    y={900 - b.h * 1.3}
                    width="7"
                    height={b.h * 1.3}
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
    /** Band that closes the spread. Omit for none. */
    end?: ReactNode;
}) {
    const w = project.world;
    const aspect = project.frameAspect ?? project.images[0].width / project.images[0].height;

    const vars = {
        "--w-ground": w.ground,
        "--w-ink": w.ink,
        "--w-accent": w.accent,
        "--w-on-accent": w.onAccent,
        "--w-accent-text": w.accentText,
        // Widest the screenshot may be while frame, thumbnails and band still fit one screen.
        "--shot-max": `calc((max(100svh, 600px) - 14.5rem) * ${aspect.toFixed(3)})`,
    } as CSSProperties;

    return (
        <section
            id={`project-${project.number}`}
            style={vars}
            aria-labelledby={`project-${project.number}-title`}
            className="relative flex min-h-svh flex-col overflow-clip bg-(--w-ground) text-(--w-ink) lg:h-svh lg:min-h-[600px]"
        >
            <Motif kind={w.motif} flip={flip} />

            <div
                className={`relative mx-auto grid min-h-0 w-full max-w-[1760px] flex-1 content-center items-center gap-10 px-4 py-10 sm:px-8 lg:gap-12 lg:px-14 lg:py-4 ${
                    flip
                        ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] xl:grid-cols-[minmax(0,1fr)_minmax(0,480px)]"
                        : "lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)]"
                }`}
            >
                {/* Copy */}
                <div className={`order-2 min-w-0 ${flip ? "lg:order-2" : "lg:order-1"}`}>
                    <h2
                        id={`project-${project.number}-title`}
                        className={`${serif.className} text-[clamp(2.75rem,min(5.2vw,9.5vh),6rem)] leading-[0.9] tracking-[-0.03em]`}
                    >
                        {project.name}
                        <span className="text-(--w-accent-text)">.</span>
                    </h2>
                    <p className="mt-1.5 text-sm text-(--w-ink)/65 tall:mt-3">
                        {project.category.toLowerCase()} · {project.year}
                    </p>

                    <p
                        className={`${serif.className} mt-3 text-[clamp(1.15rem,min(1.65vw,3.1vh),1.55rem)] leading-[1.18] text-(--w-ink)/80 tall:mt-6`}
                    >
                        {project.tagline}
                    </p>

                    <div className="mt-3 tall:mt-7">
                        <ProjectTabs
                            built={project.built}
                            engineering={project.engineering}
                            stack={groupStack(project.stack)}
                            deployed={project.deployed}
                        />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3 tall:mt-8">
                        <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex h-11 items-center gap-3 rounded-full bg-(--w-accent) pl-6 pr-5 text-sm font-semibold text-(--w-on-accent) transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] tall:h-12"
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
                            className="inline-flex h-11 items-center gap-2 rounded-full border border-(--w-ink)/30 px-5 text-sm font-semibold transition-[transform,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] tall:h-12 [@media(hover:hover)]:hover:border-(--w-ink)"
                        >
                            <FiGithub aria-hidden />
                            Source
                        </a>
                    </div>
                </div>

                {/* Screenshots: inside the page padding, sized to the screen height */}
                <div className={`order-1 min-w-0 ${flip ? "lg:order-1" : "lg:order-2"}`}>
                    <ShotReveal fromRight={flip}>
                        <div className={`mx-auto w-full lg:max-w-(--shot-max) ${flip ? "lg:ml-0" : "lg:mr-0"}`}>
                            <ProjectGallery
                                images={project.images}
                                captions={project.captions}
                                aspect={aspect}
                                name={project.name}
                                alt={project.imageAlt}
                                sizes="(min-width: 1024px) 58vw, 100vw"
                            />
                        </div>
                    </ShotReveal>
                </div>
            </div>

            {end && <div className="relative">{end}</div>}
        </section>
    );
}
