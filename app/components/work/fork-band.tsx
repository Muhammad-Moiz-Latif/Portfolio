import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { serif } from "@/app/fonts";

/**
 * Closes the featured work on the home page as a choice: see more projects, or
 * carry on down the page. Painted solid terracotta so it belongs to neither the
 * spread above nor the section below.
 */
export default function ForkBand({
    more,
    onward,
}: {
    more: { href: string; title: string; label: string };
    onward: { href: string; label: string };
}) {
    return (
        <div className="relative flex shrink-0 flex-col gap-3 bg-accent px-4 py-3 text-paper sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-14 tall:py-5">
            <p className={`${serif.className} text-[clamp(1.5rem,min(2.8vw,5vh),2.75rem)] leading-none tracking-[-0.02em]`}>
                {more.title}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                <Link
                    href={more.href}
                    className="group inline-flex h-11 items-center gap-3 rounded-full bg-paper pl-6 pr-5 text-ink transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
                >
                    {more.label}
                    <FiArrowUpRight
                        aria-hidden
                        className="text-lg transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                    />
                </Link>
                <a
                    href={onward.href}
                    className="group inline-flex h-11 items-center gap-2 underline-offset-8 [@media(hover:hover)]:hover:underline"
                >
                    {onward.label}
                    <FiArrowDown
                        aria-hidden
                        className="text-lg transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-y-1"
                    />
                </a>
            </div>
        </div>
    );
}
