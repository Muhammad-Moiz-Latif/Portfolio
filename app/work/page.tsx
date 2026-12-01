import Link from "next/link";
import { FiArrowDown, FiArrowUpRight, FiGithub } from "react-icons/fi";

import { mono, serif } from "@/app/fonts";
import { projects } from "@/app/data/projects";
import {
    MotionMountReveal,
    MotionReveal,
    MotionStagger,
    MotionItem,
} from "@/app/components/motion";
import ProjectGallery from "@/app/components/project-gallery";
import { techIcons } from "@/app/components/tech-icons";

const themes = {
    dark: {
        section: "bg-ink text-paper",
        border: "border-paper/15",
        subtleBorder: "border-paper/10",
        muted: "text-paper/40",
        body: "text-paper/65",
        soft: "text-paper/50",
        panel: "bg-paper/[0.035]",
        panelStrong: "bg-paper/[0.06]",
        tech: "text-paper/55 hover:text-paper",
    },

    light: {
        section: "bg-paper text-ink",
        border: "border-ink/15",
        subtleBorder: "border-ink/10",
        muted: "text-ink/40",
        body: "text-ink/65",
        soft: "text-ink/50",
        panel: "bg-ink/[0.035]",
        panelStrong: "bg-ink/[0.06]",
        tech: "text-ink/55 hover:text-ink",
    },
} as const;

function SectionLabel({
    children,
    muted = false,
}: {
    children: React.ReactNode;
    muted?: boolean;
}) {
    return (
        <p
            className={`${mono.className} text-[8px] font-medium uppercase tracking-[0.24em] ${muted ? "text-current/35" : "text-accent"
                }`}
        >
            {children}
        </p>
    );
}

function TechList({
    stack,
    theme,
}: {
    stack: string[];
    theme: (typeof themes)[keyof typeof themes];
}) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-2.5">
            {stack.map((tech) => {
                const Icon = techIcons[tech];

                return (
                    <div
                        key={tech}
                        className={`group flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.05em] transition-colors ${theme.tech}`}
                    >
                        <span className="flex size-3.5 items-center justify-center">
                            {Icon ? (
                                <Icon className="text-[11px] opacity-55 transition-opacity group-hover:opacity-100" />
                            ) : (
                                <span className="size-1 rounded-full bg-current opacity-40" />
                            )}
                        </span>

                        {tech}
                    </div>
                );
            })}
        </div>
    );
}

export default function WorkPage() {
    const total = String(projects.length).padStart(2, "0");

    return (
        <main id="work" className="overflow-x-hidden bg-paper">
            {/* Shared site navigation — Work is a real page, not just a section. */}

            {/* =========================================================
                INTRO
            ========================================================= */}

            <section className="relative min-h-0 bg-paper text-ink lg:min-h-[calc(100svh-5.5rem)]">
                <div className="mx-auto flex min-h-0 w-full max-w-[1600px] flex-col px-6 py-10 sm:px-8 lg:min-h-[calc(100svh-5.5rem)] lg:px-12 lg:py-8">
                    <div className="flex flex-1 items-center py-14 lg:py-16">
                        <div className="grid w-full gap-14 lg:grid-cols-[0.58fr_0.42fr] lg:items-end lg:gap-20">
                            <MotionMountReveal>
                                <p
                                    className={`${mono.className} mb-6 text-[9px] uppercase tracking-[0.25em] text-accent`}
                                >
                                    Selected work
                                </p>

                                <h1
                                    className={`${serif.className} max-w-[900px] text-[clamp(3rem,9vw,9.5rem)] leading-[0.78] tracking-[-0.065em]`}
                                >
                                    Things
                                    <br />
                                    <span className="text-accent">
                                        I&apos;ve built.
                                    </span>
                                </h1>

                                <p className="mt-10 max-w-[530px] text-[15px] leading-7 text-ink/60">
                                    A selection of products built across
                                    real-time collaboration, commerce,
                                    publishing, product design and AI-oriented
                                    experiences.
                                </p>

                                <div className="mt-10 flex items-center gap-3">
                                    <span className="size-1.5 rounded-full bg-accent" />

                                    <span
                                        className={`${mono.className} text-[8px] uppercase tracking-[0.2em] text-ink/40`}
                                    >
                                        Built to solve problems, not fill screens
                                    </span>
                                </div>
                            </MotionMountReveal>

                            {/* PROJECT INDEX */}
                            <MotionStagger className="border-t border-ink/15">
                                {projects.map((project) => (
                                    <MotionItem key={project.number}>
                                        <a
                                            href={`#project-${project.number}`}
                                            className="group grid min-h-12 grid-cols-[28px_1fr_auto] items-center gap-4 border-b border-ink/15 py-4 transition-colors hover:text-accent"
                                        >
                                            <span
                                                className={`${mono.className} text-[9px] text-ink/30`}
                                            >
                                                {project.number}
                                            </span>

                                            <div className="min-w-0">
                                                <div className="flex items-baseline gap-3">
                                                    <span
                                                        className={`${serif.className} text-[26px] leading-none tracking-[-0.035em]`}
                                                    >
                                                        {project.name}
                                                    </span>

                                                    <span className="hidden truncate text-[8px] uppercase tracking-[0.18em] text-ink/35 md:block">
                                                        {project.category}
                                                    </span>
                                                </div>
                                            </div>

                                            <FiArrowUpRight className="text-ink/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                                        </a>
                                    </MotionItem>
                                ))}
                            </MotionStagger>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
                PROJECTS
            ========================================================= */}

            {projects.map((project, i) => {
                const theme = i % 2 === 0 ? themes.dark : themes.light;
                // Project 01 image on LEFT, 02 on RIGHT, 03 on LEFT, etc.
                const imageLeft = i % 2 === 0;
                const next = projects[i + 1];

                return (
                    <section
                        key={project.number}
                        id={`project-${project.number}`}
                        className={`relative min-h-[100svh] overflow-x-clip ${theme.section}`}
                    >
                        {/* Animate the content, never the section background. */}
                        <MotionReveal className="mx-auto flex min-h-[100svh] w-full max-w-[1600px] flex-col px-5 py-5 sm:px-8 lg:px-12 lg:py-6">
                            {/* Compact project header */}
                            <header
                                className={`flex shrink-0 items-center justify-between border-b pb-3 ${theme.border}`}
                            >
                                <div className="flex items-center gap-3 sm:gap-4">
                                    <span
                                        className={`${mono.className} text-[9px] text-accent`}
                                    >
                                        {project.number}
                                    </span>
                                    <span
                                        className={`${mono.className} text-[8px] uppercase tracking-[0.2em] ${theme.muted}`}
                                    >
                                        {project.category}
                                    </span>
                                </div>

                                <span
                                    className={`${mono.className} text-[8px] uppercase tracking-[0.2em] ${theme.muted}`}
                                >
                                    {project.year} · {project.number} / {total}
                                </span>
                            </header>

                            {/* One-screen project composition */}
                            <div
                                className={`grid min-h-0 flex-1 items-center gap-7 py-6 lg:grid-cols-12 lg:gap-10 lg:py-8 ${imageLeft
                                        ? "lg:[&>div:first-child]:order-1 lg:[&>div:last-child]:order-2"
                                        : "lg:[&>div:first-child]:order-2 lg:[&>div:last-child]:order-1"
                                    }`}
                            >
                                {/* Project visual */}
                                <div className="-mx-5 min-w-0 sm:mx-0 lg:col-span-7">
                                    <ProjectGallery
                                        images={project.images}
                                        name={project.name}
                                        alt={project.imageAlt}
                                        sizes="(min-width: 1024px) 64vw, 100vw"
                                        className={`aspect-[2600/1200] w-full ${theme.border} shadow-[0_35px_100px_-35px_rgba(0,0,0,0.45)]`}
                                    />
                                </div>

                                {/* Recruiter-first content */}
                                <div className="min-w-0 lg:col-span-5">
                                    <div className="max-w-[580px]">
                                        <div className="mb-3 flex items-center gap-3">
                                            <span
                                                className={`${mono.className} text-[8px] uppercase tracking-[0.22em] text-accent`}
                                            >
                                                {project.accentLabel}
                                            </span>
                                            <span className={`h-px w-8 ${theme.border}`} />
                                        </div>

                                        <h2
                                            className={`${serif.className} text-[clamp(3.4rem,7vw,6.8rem)] leading-[0.78] tracking-[-0.065em]`}
                                        >
                                            {project.name}
                                            <span className="text-accent">.</span>
                                        </h2>

                                        <p
                                            className={`${serif.className} mt-5 max-w-[520px] text-[clamp(1.15rem,1.8vw,1.55rem)] leading-[1.15] tracking-[-0.025em] ${theme.body}`}
                                        >
                                            {project.tagline}
                                        </p>

                                        <p
                                            className={`mt-4 max-w-[500px] text-[12px] leading-5 ${theme.body}`}
                                        >
                                            {project.description}
                                        </p>

                                        {/* The strongest proof, without the case-study wall of text */}
                                        <div className="mt-6 grid gap-3 border-y border-current/10 py-5 sm:grid-cols-3 lg:grid-cols-1 2xl:grid-cols-3">
                                            {project.built.slice(0, 3).map((item, index) => (
                                                <div key={item} className="flex gap-2.5">
                                                    <span
                                                        className={`${mono.className} mt-0.5 shrink-0 text-[7px] text-accent`}
                                                    >
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>
                                                    <p
                                                        className={`text-[10px] leading-[1.45] ${theme.body}`}
                                                    >
                                                        {item}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                                            <TechList
                                                stack={project.stack.slice(0, 6)}
                                                theme={theme}
                                            />
                                        </div>

                                        <div
                                            className={`mt-6 flex flex-wrap items-center gap-3 border-t pt-5 ${theme.border}`}
                                        >
                                            {project.href && (
                                                <a
                                                    href={project.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex h-9 items-center gap-4 rounded-full bg-accent pl-4 pr-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-paper"
                                                >
                                                    <span>View live</span>
                                                    <span className="flex size-7 items-center justify-center rounded-full bg-paper text-accent transition-transform duration-300 group-hover:rotate-45">
                                                        <FiArrowUpRight />
                                                    </span>
                                                </a>
                                            )}

                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`group flex h-9 items-center gap-2 rounded-full border px-4 text-[8px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-accent hover:text-accent ${theme.border}`}
                                                >
                                                    <FiGithub />
                                                    <span>Source</span>
                                                </a>
                                            )}

                                            <span
                                                className={`${mono.className} ml-auto hidden text-[8px] uppercase tracking-[0.16em] ${theme.muted} sm:block`}
                                            >
                                                {project.deployed || "deployed on vercel"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tiny navigation rail — keeps the page scannable */}
                            <footer
                                className={`flex shrink-0 items-center justify-between border-t pt-3 ${theme.border}`}
                            >
                                <span
                                    className={`${mono.className} text-[8px] uppercase tracking-[0.2em] ${theme.muted}`}
                                >
                                    {project.problem.split(".")[0]}.
                                </span>

                                {next ? (
                                    <a
                                        href={`#project-${next.number}`}
                                        className="group flex items-center gap-2 text-right"
                                    >
                                        <span
                                            className={`${mono.className} text-[9px] uppercase tracking-[0.2em] ${theme.muted}`}
                                        >
                                            Next · {next.name}
                                        </span>
                                        <FiArrowDown className="transition-transform group-hover:translate-y-1" />
                                    </a>
                                ) : (
                                    <a
                                        href="#work"
                                        className="group flex items-center gap-2 text-right"
                                    >
                                        <span
                                            className={`${mono.className} text-[9px] uppercase tracking-[0.2em] ${theme.muted}`}
                                        >
                                            Back to work
                                        </span>
                                        <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </a>
                                )}
                            </footer>
                        </MotionReveal>
                    </section>
                );
            })}

            {/* =========================================================
                FOOTER
            ========================================================= */}

            <footer className="bg-paper px-6 pb-8 pt-20 text-ink sm:px-8 lg:px-12 lg:pb-10 lg:pt-28">
                <MotionReveal className="mx-auto max-w-[1600px]">
                    <div className="flex flex-col gap-8 border-t border-ink/15 pt-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <SectionLabel>End of work</SectionLabel>

                            <p
                                className={`${serif.className} mt-4 max-w-[620px] text-[clamp(2rem,4vw,3.8rem)] leading-[0.9] tracking-[-0.05em]`}
                            >
                                Five projects.
                                <br />
                                <span className="text-accent">
                                    One engineering mindset.
                                </span>
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/#contact"
                                className="flex h-11 items-center gap-4 rounded-full bg-accent pl-5 pr-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-paper"
                            >
                                Get in touch
                                <span className="flex size-7 items-center justify-center rounded-full bg-paper text-accent">
                                    <FiArrowUpRight />
                                </span>
                            </Link>

                            <a
                                href="#work"
                                className="flex h-11 items-center gap-4 rounded-full border border-ink/20 pl-5 pr-5 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent"
                            >
                                Back to top
                            </a>
                        </div>
                    </div>
                </MotionReveal>
            </footer>
        </main>
    );
}