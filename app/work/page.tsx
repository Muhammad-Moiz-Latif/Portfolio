import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { archivo, serif } from "@/app/fonts";
import { projects } from "@/app/data/projects";
import { MotionMountReveal, MotionReveal } from "@/app/components/motion";
import WorkSpreads from "@/app/components/work/work-spreads";

export default function WorkPage() {
    return (
        <main id="work" className={`overflow-x-clip bg-paper text-ink ${archivo.className}`}>
            {/* Intro — one compact row so the work leads the first viewport */}
            <section className="mx-auto max-w-[1760px] px-4 pb-5 pt-8 sm:px-8 lg:px-14 lg:pb-6 lg:pt-10">
                <MotionMountReveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                    <div className="lg:flex lg:items-end lg:gap-12">
                        <h1
                            className={`${serif.className} text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.9] tracking-[-0.035em]`}
                        >
                            Things I&apos;ve <span className="text-accent">built.</span>
                        </h1>

                        <p className="mt-4 hidden max-w-[46ch] text-base leading-7 text-ink/70 sm:block lg:mt-0">
                            Five shipped products, each in its own world, with the
                            live site and the source one click away.
                        </p>
                    </div>

                    <Link
                        id="work-cta"
                        href="/#contact"
                        className="group inline-flex h-12 w-fit shrink-0 items-center gap-3 rounded-full bg-accent pl-6 pr-5 text-sm font-semibold text-paper transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
                    >
                        Start a conversation
                        <FiArrowUpRight aria-hidden className="text-lg" />
                    </Link>
                </MotionMountReveal>
            </section>

            <WorkSpreads projects={projects} />

            {/* Close */}
            <footer className="mx-auto max-w-[1760px] px-4 pb-12 pt-20 sm:px-8 lg:px-14 lg:pb-16 lg:pt-28">
                <MotionReveal>
                    <div className="flex flex-col gap-8 border-t border-ink/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p
                                className={`${serif.className} max-w-[18ch] text-balance text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em]`}
                            >
                                Five projects.
                                <br />
                                <span className="text-accent">One engineering mindset.</span>
                            </p>
                            <p className="mt-5 max-w-[44ch] text-base leading-7 text-ink/70">
                                Open to full-time roles and to freelance or contract work.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <Link
                                href="/#contact"
                                className="group inline-flex h-12 items-center gap-3 rounded-full bg-accent pl-6 pr-5 text-sm font-semibold text-paper transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
                            >
                                Start a conversation
                                <FiArrowUpRight aria-hidden className="text-lg" />
                            </Link>

                            <a
                                href="#top"
                                className="inline-flex h-12 items-center rounded-full border border-ink/30 px-5 text-sm font-semibold transition-[transform,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] [@media(hover:hover)]:hover:border-ink"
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
