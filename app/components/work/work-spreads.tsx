import type { ReactNode } from "react";
import type { Project } from "@/app/data/projects";
import NextBand from "./next-band";
import WorldSpread from "./world-spread";

/**
 * One world spread per project. Sides alternate, and each spread closes with a
 * band in the next project's world. `last` closes the final spread (omit for none).
 */
export default function WorkSpreads({
    projects,
    last,
}: {
    projects: Project[];
    last?: ReactNode;
}) {
    return (
        <div>
            {projects.map((project, i) => {
                const next = projects[i + 1];
                const end = next ? (
                    <NextBand
                        href={`#project-${next.number}`}
                        lead="Up next,"
                        title={next.teaser.pitch}
                        note={next.teaser.hook}
                        world={next.world}
                        down
                    />
                ) : (
                    last
                );

                return (
                    <WorldSpread
                        key={project.number}
                        project={project}
                        flip={i % 2 === 1}
                        end={end}
                    />
                );
            })}
        </div>
    );
}
