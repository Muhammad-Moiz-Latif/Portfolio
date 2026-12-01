import type { Project } from "@/app/data/projects";
import type { SpreadEnd } from "./world-spread";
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
    last?: SpreadEnd;
}) {
    return (
        <div>
            {projects.map((project, i) => {
                const next = projects[i + 1];
                const end: SpreadEnd | undefined = next
                    ? {
                          href: `#project-${next.number}`,
                          lead: "Up next",
                          title: next.name,
                          note: next.tagline,
                          world: next.world,
                          down: true,
                      }
                    : last;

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
