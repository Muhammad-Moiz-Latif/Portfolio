import { serif } from "@/app/fonts";
import { MotionReveal } from "./motion";
import AboutThread from "./about-thread";

const principles = [
    {
        title: "See the whole picture",
        text: "I want to understand the problem, its moving parts, dependencies, and failure points before I build.",
    },
    {
        title: "Keep complexity earned",
        text: "If a simpler solution works, I prefer it. Complexity should solve a problem, not decorate the code.",
    },
    {
        title: "Plan, then adapt",
        text: "I like a clear direction before coding, but I will change course when the reality of the problem demands it.",
    },
];

/** A knot that loses its amplitude from left to right and ends as a straight line. */
const THREAD = (() => {
    const points: string[] = [];
    const steps = 900;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const knot = Math.max(0, 1 - t / 0.68) ** 1.5;
        const amp = knot * Math.min(1, t / 0.025);
        const x = t * 1200 + amp * (46 * Math.sin(t * 143) + 22 * Math.sin(t * 61));
        const y = 60 + amp * (44 * Math.cos(t * 118 + 0.6) + 20 * Math.sin(t * 47));
        points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return `M${points.join("L")}`;
})();

export default function About() {
    return (
        <section
            id="about"
            className="relative flex min-h-dvh overflow-x-clip bg-ink text-paper lg:h-svh lg:min-h-[600px]"
        >
            <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-center px-6 py-12 lg:px-14 lg:py-6">
                <MotionReveal className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
                    <h2
                        className={`${serif.className} text-balance text-[clamp(2.8rem,min(5.4vw,10.5vh),6rem)] leading-[0.9] tracking-[-0.03em]`}
                    >
                        I like understanding things before I{" "}
                        <em className="text-accent">build them.</em>
                    </h2>

                    <p className="max-w-[50ch] pb-1 text-[15px] leading-6 text-paper/75 tall:text-base tall:leading-7">
                        I care about what happens underneath the interface: how the
                        pieces fit together, where complexity comes from, and what
                        can go wrong. The goal is not to make things complicated. It
                        is to make them make sense.
                    </p>
                </MotionReveal>

                <ul className="mt-[min(4.5vh,3.5rem)] grid gap-6 border-t border-paper/20 pt-4 md:grid-cols-3 md:gap-10 tall:pt-6">
                    {principles.map((p, i) => (
                        <li key={p.title}>
                            <MotionReveal delay={i * 0.08}>
                                <h3
                                    className={`${serif.className} text-[clamp(1.45rem,min(2.2vw,4.2vh),2.1rem)] leading-none tracking-[-0.02em]`}
                                >
                                    {p.title}
                                </h3>
                                <p className="mt-2 max-w-[40ch] text-sm leading-[1.35rem] text-paper/70 tall:mt-3 tall:text-[15px] tall:leading-6">
                                    {p.text}
                                </p>
                            </MotionReveal>
                        </li>
                    ))}
                </ul>

                {/* The quote, acted out: complexity on the left, simplicity on the right */}
                <figure className="mt-[min(2vh,2rem)] pr-2">
                    <AboutThread d={THREAD} />
                    <blockquote
                        className={`${serif.className} mt-[min(1.5vh,1.25rem)] flex flex-col gap-1 text-[clamp(1.7rem,min(3.1vw,6vh),3.25rem)] leading-[1.05] tracking-[-0.02em] lg:flex-row lg:items-baseline lg:justify-between lg:gap-8`}
                    >
                        <span className="text-paper/65">&ldquo;An idiot admires complexity,</span>
                        <span className="lg:text-right">
                            a genius admires <em className="text-accent">simplicity.&rdquo;</em>
                        </span>
                    </blockquote>
                    <figcaption className="mt-2 text-sm text-paper/65 lg:text-right">
                        Terry A. Davis
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
