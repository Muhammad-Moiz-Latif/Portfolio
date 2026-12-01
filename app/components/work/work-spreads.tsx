import type { Project } from "@/app/data/projects";
import WorkRail from "./work-rail";
import WorldSpread from "./world-spread";

/** The rail plus one world spread per project. */
export default function WorkSpreads({
    projects,
    endLink,
}: {
    projects: Project[];
    endLink?: { href: string; label: string };
}) {
    return (
        <div>
            <WorkRail
                projects={projects.map(({ number, name, category, year, world }) => ({
                    number,
                    name,
                    category,
                    year,
                    world,
                }))}
            />
            {projects.map((project, i) => (
                <WorldSpread
                    key={project.number}
                    project={project}
                    next={projects[i + 1]}
                    endLink={endLink}
                />
            ))}
        </div>
    );
}
