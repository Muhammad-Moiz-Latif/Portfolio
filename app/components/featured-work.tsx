import { featuredProjects } from "@/app/data/projects";
import WorkIntro from "./work/work-intro";
import WorkSpreads from "./work/work-spreads";

// Closing band on the homepage: paper ground, hands over to the next section.
const SITE = { ground: "#11110F", ink: "#EDE9E0", accent: "#C56A4A", onAccent: "#11110F" };

/** Homepage "Selected work": an intro, then the first three projects, each in its own world. */
export default function Work() {
    return (
        <div id="projects">
            <WorkIntro
                projects={featuredProjects}
                title={<>Selected <span className="text-accent">work.</span></>}
                blurb="Three of five shipped products. Each one lives in its own world, with the live site and the source one click away."
                after={{ href: "/work", label: "See all five projects" }}
            />
            <WorkSpreads
                projects={featuredProjects}
                last={{
                    href: "/work",
                    lead: "There's more",
                    title: "All five projects",
                    world: SITE,
                }}
            />
        </div>
    );
}
