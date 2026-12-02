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
 * colours and pitches what is coming without naming it; the name is the reveal
 * on the next screen. The whole band is the link.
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
    /** Words that open the sentence, e.g. "Up next,". */
    lead: string;
    /** The rest of the sentence, e.g. "an e-commerce platform". */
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
            className="group relative flex shrink-0 items-center justify-between gap-6 border-t border-(--n-ink)/15 bg-(--n-ground) px-4 py-3 text-(--n-ink) sm:px-8 lg:px-14 tall:py-5"
        >
            <span className="flex min-w-0 flex-col gap-1 lg:flex-row lg:items-center lg:gap-10">
                <span
                    className={`${serif.className} text-[clamp(1.5rem,min(3.1vw,5.4vh),3rem)] leading-[1.02] tracking-[-0.02em] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-x-1.5`}
                >
                    <em className="text-(--n-ink)/65">{lead}</em> {title}
                </span>
                {note && (
                    <span className="max-w-[34ch] text-[13px] leading-5 text-(--n-ink)/75 tall:text-sm">
                        {note}
                    </span>
                )}
            </span>

            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--n-accent) text-(--n-on-accent) transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-active:scale-95 tall:size-14 [@media(hover:hover)]:group-hover:scale-105">
                <Arrow
                    aria-hidden
                    className={`text-xl transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        down
                            ? "[@media(hover:hover)]:group-hover:translate-y-1"
                            : "[@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5"
                    }`}
                />
            </span>
        </Link>
    );
}
