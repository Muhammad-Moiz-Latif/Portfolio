import type { Project } from "@/app/data/projects";

const line = (colour: string, strength: number) =>
    `color-mix(in oklab, ${colour} ${strength}%, transparent)`;

/** Each world's background motif, redrawn at panel size. Reads the --p-* colours. */
export default function PanelMotif({
    kind,
    compact = false,
}: {
    kind: Project["world"]["motif"];
    /** Narrower panels. */
    compact?: boolean;
}) {
    const base = "pointer-events-none absolute inset-0";

    if (kind === "lime") {
        return (
            <span
                aria-hidden
                className={`pointer-events-none absolute -right-14 rounded-full bg-(--p-accent) ${
                    compact ? "bottom-16 size-[min(15vw,28vh,240px)]" : "bottom-8 size-[min(22vw,38vh,320px)]"
                }`}
            />
        );
    }

    if (kind === "wave") {
        return (
            <svg
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-24 h-[30%] w-full"
                viewBox="0 0 220 100"
                preserveAspectRatio="none"
            >
                {Array.from({ length: 22 }, (_, i) => {
                    const h = Math.round(14 + Math.abs(Math.sin(i * 0.9) * 52 + Math.sin(i * 0.31) * 30));
                    return (
                        <rect key={i} x={i * 10 + 3} y={50 - h / 2} width="4" height={h} fill="var(--p-accent)" opacity="0.3" />
                    );
                })}
            </svg>
        );
    }

    if (kind === "scan") {
        // Same marks as the Axion spread: corner brackets and a run of short ticks.
        const corner = "absolute size-6 border-(--p-accent)";
        return (
            <span aria-hidden className={base}>
                <span className={`${corner} left-2 top-2 border-l-2 border-t-2`} />
                <span className={`${corner} right-2 top-2 border-r-2 border-t-2`} />
                <span className="absolute bottom-6 left-2 top-14 flex flex-col justify-between">
                    {Array.from({ length: 17 }, (_, i) => (
                        <span
                            key={i}
                            className={`block h-px bg-(--p-accent) opacity-60 ${i % 4 === 0 ? "w-2.5" : "w-1.5"}`}
                        />
                    ))}
                </span>
            </span>
        );
    }

    const backgrounds: Record<"blueprint" | "paper", string> = {
        blueprint: `linear-gradient(${line("var(--p-accent)", 34)} 1px, transparent 1px), linear-gradient(90deg, ${line("var(--p-accent)", 34)} 1px, transparent 1px)`,
        paper: `repeating-linear-gradient(to bottom, transparent 0 31px, ${line("var(--p-accent)", 38)} 31px 32px)`,
    };

    return (
        <span
            aria-hidden
            className={base}
            style={{
                backgroundImage: backgrounds[kind],
                backgroundSize: kind === "blueprint" ? "32px 32px" : undefined,
                maskImage: "radial-gradient(110% 85% at 100% 55%, #000 30%, transparent 80%)",
            }}
        />
    );
}
