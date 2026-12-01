import { featuredProjects } from "@/app/data/projects";
import WorkSpreads from "./work/work-spreads";

/** Homepage "Selected work": the first three projects, each in its own world. */
export default function Work() {
    return (
        <div id="projects">
            <WorkSpreads
                projects={featuredProjects}
                endLink={{ href: "/work", label: "See all five projects" }}
            />
        </div>
    );
}
