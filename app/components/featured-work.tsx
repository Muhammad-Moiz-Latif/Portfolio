import Link from "next/link";
import { FiArrowDown, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { mono, serif } from "@/app/fonts";
import { featuredProjects as projects } from "@/app/data/projects";
import { MotionReveal } from "./motion";
import ProjectGallery from "./project-gallery";
import { techIcons } from "./tech-icons";

const themes = {
    dark: {
        section: "bg-ink text-paper",
        rule: "border-paper/15",
        body: "text-paper/60",
        soft: "text-paper/45",
        faint: "text-paper/35",
        chip: "text-paper/55 hover:text-paper",
        chipIcon: "text-paper/35",
        frame: "border-paper/15",
        cta: "border-paper/30",
    },
    light: {
        section: "bg-paper text-ink",
        rule: "border-ink/15",
        body: "text-ink/65",
        soft: "text-ink/50",
        faint: "text-ink/40",
        chip: "text-ink/60 hover:text-ink",
        chipIcon: "text-ink/40",
        frame: "border-ink/15",
        cta: "border-ink/30",
    },
} as const;

/* ------------------------------------------------------------------ */
/*  Work                                                               */
/* ------------------------------------------------------------------ */

export default function Work() {
    const total = String(projects.length).padStart(2, "0");

    return (
        <div id="projects">
            {projects.map((project, i) => {
                const t = themes[i % 2 === 0 ? "dark" : "light"];
                const flip = i % 2 === 1;
                const next = projects[i + 1];

                return (
                    <section
                        key={project.number}
                        id={`project-${i + 1}`}
                        className={`relative min-h-dvh overflow-x-clip ${t.section}`}
                    >
                        <MotionReveal className="mx-auto flex min-h-dvh w-full max-w-[1600px] flex-col px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
                            {/* HEADER */}
                            <header
                                className={`flex shrink-0 items-center justify-between border-b pb-4 ${t.rule}`}
                            >
                                <span className="text-[9px] font-semibold uppercase tracking-[0.28em]">
                                    03 / Selected work
                                </span>

                                <span
                                    className={`${mono.className} text-[9px] uppercase tracking-[0.25em] ${t.faint}`}
                                >
                                    Project {project.number} / {total}
                                </span>
                            </header>

                            {/* PROJECT */}
                            <div
                                className={`
                                    grid min-h-0 flex-1
                                    items-stretch
                                    gap-10
                                    py-8
                                    lg:gap-14
                                    lg:py-10
                                    ${flip
                                        ? "lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.42fr)]"
                                        : "lg:grid-cols-[minmax(280px,0.42fr)_minmax(0,1fr)]"
                                    }
                                `}
                            >
                                {/* CONTENT */}
                                <div
                                    className={`
                                        order-last flex min-h-0 flex-col
                                        ${flip ? "lg:order-2" : "lg:order-1"}
                                    `}
                                >
                                    {/* TOP */}
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={`${mono.className} text-[9px] text-accent`}
                                            >
                                                {project.number}
                                            </span>

                                            <span
                                                className={`
                                                    text-[9px]
                                                    uppercase
                                                    tracking-[0.18em]
                                                    ${t.soft}
                                                `}
                                            >
                                                {project.category}
                                            </span>
                                        </div>

                                        <h2
                                            className={`
                                                ${serif.className}
                                                mt-4
                                                text-[clamp(3rem,5vw,6rem)]
                                                leading-[0.82]
                                                tracking-[-0.055em]
                                            `}
                                        >
                                            {project.name}
                                            <span className="text-accent">.</span>
                                        </h2>

                                        <p
                                            className={`
                                                mt-6
                                                max-w-[330px]
                                                text-[13px]
                                                leading-5
                                                lg:text-sm
                                                lg:leading-6
                                                ${t.body}
                                            `}
                                        >
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* BOTTOM */}
                                    <div className="mt-auto">
                                        {/* TECHNOLOGIES */}
                                        <ul
                                            className="
                                                grid max-w-[350px]
                                                grid-cols-2
                                                gap-x-5
                                                gap-y-2.5
                                            "
                                        >
                                            {project.stack.map((tech) => {
                                                const Icon = techIcons[tech];

                                                return (
                                                    <li
                                                        key={tech}
                                                        className={`
                                                            group/tech
                                                            flex
                                                            items-center
                                                            gap-1.5
                                                            text-[9px]
                                                            font-medium
                                                            uppercase
                                                            tracking-[0.07em]
                                                            ${t.chip}
                                                        `}
                                                    >
                                                        <span
                                                            className="
                                                                flex
                                                                size-3.5
                                                                shrink-0
                                                                items-center
                                                                justify-center
                                                            "
                                                        >
                                                            {Icon ? (
                                                                <Icon
                                                                    className={`
                                                                        text-[12px]
                                                                        ${t.chipIcon}
                                                                        transition-colors
                                                                        duration-300
                                                                        group-hover/tech:text-accent
                                                                    `}
                                                                />
                                                            ) : (
                                                                <span
                                                                    className="
                                                                        size-1
                                                                        rounded-full
                                                                        bg-current
                                                                        opacity-30
                                                                    "
                                                                />
                                                            )}
                                                        </span>

                                                        <span>{tech}</span>
                                                    </li>
                                                );
                                            })}
                                        </ul>

                                        {/* CTA */}
                                        <div
                                            className={`mt-6 flex flex-wrap items-center gap-3 border-t pt-5 ${t.rule}`}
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
                                                    className={`group flex h-9 items-center gap-2 rounded-full border px-4 text-[8px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-accent hover:text-accent ${t.cta}`}
                                                >
                                                    <FiGithub />
                                                    <span>Source</span>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* IMAGE — carousel + lightbox */}
                                <div
                                    className={`
                                        order-first relative
                                        w-[calc(100%+2.5rem)]
                                        min-w-0
                                        self-center
                                        aspect-[2600/1200]
                                        -mx-5 sm:mx-0
                                        ${flip ? "lg:order-1" : "lg:order-2"}
                                    `}
                                >
                                    <ProjectGallery
                                        images={project.images}
                                        name={project.name}
                                        alt={project.imageAlt}
                                        sizes="(min-width: 1280px) 62vw, (min-width: 1024px) 58vw, 100vw"
                                        className={`h-full w-full ${t.frame} shadow-[0_35px_100px_-35px_rgba(0,0,0,0.5)]`}
                                    />
                                </div>
                            </div>

                            {/* FOOTER */}
                            <footer
                                className={`
                                    flex shrink-0 flex-col items-start gap-2
                                    sm:flex-row sm:items-center
                                    justify-between
                                    border-t pt-4
                                    ${t.rule}
                                `}
                            >
                                <span
                                    className={`
                                        ${mono.className}
                                        text-[8px]
                                        uppercase
                                        tracking-[0.2em]
                                        ${t.faint}
                                    `}
                                >
                                    {project.deployed}
                                </span>

                                {next ? (
                                    <a
                                        href={`#project-${i + 2}`}
                                        className="
                                            group
                                            flex items-center gap-2
                                            text-[8px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.2em]
                                            transition-colors
                                            hover:text-accent
                                        "
                                    >
                                        Next · {next.name}

                                        <FiArrowDown
                                            className="
                                                transition-transform
                                                group-hover:translate-y-0.5
                                            "
                                        />
                                    </a>
                                ) : (
                                    <Link
                                        href="/work"
                                        className="
                                            group
                                            flex items-center gap-2
                                            text-[8px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.2em]
                                            transition-colors
                                            hover:text-accent
                                        "
                                    >
                                        View all work

                                        <FiArrowUpRight
                                            className="
                                                transition-transform
                                                group-hover:-translate-y-0.5
                                                group-hover:translate-x-0.5
                                            "
                                        />
                                    </Link>
                                )}
                            </footer>
                        </MotionReveal>
                    </section>
                );
            })}
        </div>
    );
}