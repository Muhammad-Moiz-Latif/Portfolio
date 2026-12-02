import { featuredProjects } from "@/app/data/projects";
import ForkBand from "./work/fork-band";
import WorkIntro from "./work/work-intro";
import WorkSpreads from "./work/work-spreads";

/** Homepage "Selected work": an intro, then featured projects, each in its own world. */
export default function Work() {
    return (
        <div id="projects">
            <WorkIntro
                projects={featuredProjects}
                title={<>Selected <span className="text-accent">work.</span></>}
                blurb="Products I designed, built and shipped. Each lives in its own world, with the live site and the source one click away."
                after={{ href: "/work", label: "More projects" }}
            />
            <WorkSpreads
                projects={featuredProjects}
                last={
                    <ForkBand
                        more={{ href: "/work", title: "There are more projects.", label: "See more projects" }}
                        onward={{ href: "#experience", label: "Or keep going to my journey" }}
                    />
                }
            />
        </div>
    );
}
