import type { CSSProperties } from "react";
import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { serif } from "@/app/fonts";

export type BandWorld = {
    ground: string;
    ink: string;
    accent: string;
    onAccent: string;
};

/**
 * Full-bleed band that closes a spread. It is painted in the NEXT world's
 * colours, so the page hands over from one world to the next instead of
 * cutting between them. The whole band is the link.
 */
export default function NextBand({
    href,
    lead,
    title,
    note,
    world,
    down = false,
}: {
    href: string;
    /** Small word before the title, e.g. "Up next". */
    lead: string;
    title: string;
    note?: string;
    world: BandWorld;
    /** Arrow points down (in-page anchor) rather than up-right (navigation). */
    down?: boolean;
}) {
    const vars = {
        "--n-ground": world.ground,
        "--n-ink": world.ink,
        "--n-accent": world.accent,
        "--n-on-accent": world.onAccent,
    } as CSSProperties;

    const Arrow = down ? FiArrowDown : FiArrowUpRight;

    return (
        <Link
            href={href}
            style={vars}
            className="group relative flex items-center justify-between gap-6 border-t border-(--n-ink)/15 bg-(--n-ground) px-4 py-7 text-(--n-ink) sm:px-8 lg:px-14 lg:py-9"
        >
            <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                <span className="text-base text-(--n-ink)/70">{lead}</span>
                <span
                    className={`${serif.className} truncate text-[clamp(2.25rem,4.2vw,3.75rem)] leading-none tracking-[-0.03em] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-1.5`}
                >
                    {title}
                </span>
                {note && (
                    <span className="hidden max-w-[34ch] text-sm leading-5 text-(--n-ink)/65 xl:block">
                        {note}
                    </span>
                )}
            </span>

            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-(--n-accent) text-(--n-on-accent) transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-active:scale-95 lg:size-16 [@media(hover:hover)]:group-hover:scale-105">
                <Arrow
                    aria-hidden
                    className={`text-2xl transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        down
                            ? "[@media(hover:hover)]:group-hover:translate-y-1"
                            : "[@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5"
                    }`}
                />
            </span>
        </Link>
    );
}
