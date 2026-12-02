import { oswald } from "@/app/fonts";

/**
 * The oversized name, split around the portrait. Rendered twice: once solid, and
 * once hatched inside the "underneath" lens, so both must share this markup.
 */
export default function HeroName({
    letterClass = "",
    rise = false,
}: {
    letterClass?: string;
    /** Letters lift into place on first paint. */
    rise?: boolean;
}) {
    const motion = (order: number) => ({
        className: rise ? "hero-rise" : "",
        style: rise ? { animationDelay: `${order * 45}ms` } : undefined,
    });

    const word = (text: string, from: number) =>
        [...text].map((letter, i) => {
            const m = motion(from + i);
            return (
                <span key={i} className={`inline-block ${letterClass} ${m.className}`} style={m.style}>
                    {letter}
                </span>
            );
        });

    const dot = motion(9);

    return (
        <div className={`pointer-events-none absolute inset-x-0 top-[9%] md:portrait:top-[17%] ${oswald.className}`}>
            <div className="grid select-none grid-cols-[1fr_12vw_1fr] text-[14.2vw] font-bold uppercase leading-[0.88] tracking-[-0.015em] text-ink [@media(min-width:1024px)_and_(max-aspect-ratio:3/2)]:grid-cols-[1fr_17vw_1fr] [@media(min-width:1024px)_and_(max-aspect-ratio:3/2)]:text-[12.8vw]">
                <span className="justify-self-end pr-[0.02em]">{word("Moiz", 0)}</span>
                <span />
                <span className="justify-self-start pl-[0.02em]">
                    {word("Latif", 4)}
                    <span className={`inline-block text-accent ${dot.className}`} style={dot.style}>
                        .
                    </span>
                </span>
            </div>
        </div>
    );
}
