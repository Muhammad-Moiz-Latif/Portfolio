import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { archivo, serif } from "@/app/fonts";
import { projects } from "@/app/data/projects";
import WorkIntro from "@/app/components/work/work-intro";
import WorkSpreads from "@/app/components/work/work-spreads";

export default function WorkPage() {
    return (
        <main id="work" className={`overflow-x-clip bg-paper text-ink ${archivo.className}`}>
            <WorkIntro
                as="h1"
                underNav
                projects={projects}
                title={<>Things I&apos;ve <span className="text-accent">built.</span></>}
                blurb="Products across real-time collaboration, commerce, publishing, fitness and AI search, designed, built and shipped."
            />

            <WorkSpreads projects={projects} />

            {/* Slim close */}
            <footer className="border-t border-ink/15 bg-paper">
                <div className="mx-auto flex max-w-[1760px] flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
                    <p className={`${serif.className} text-[1.75rem] leading-none`}>
                        Have something worth <em className="text-accent">building?</em>
                    </p>

                    <div className="flex flex-wrap items-center gap-6">
                        <a
                            href="#top"
                            className="inline-flex h-11 items-center text-sm text-ink/70 underline-offset-4 [@media(hover:hover)]:hover:text-ink [@media(hover:hover)]:hover:underline"
                        >
                            Back to top
                        </a>
                        <Link
                            href="/#contact"
                            className="group inline-flex h-11 items-center gap-3 rounded-full bg-accent pl-5 pr-4 text-sm font-semibold text-paper transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
                        >
                            Start a conversation
                            <FiArrowUpRight aria-hidden className="text-lg" />
                        </Link>
                    </div>
                </div>
            </footer>
        </main>
    );
}
