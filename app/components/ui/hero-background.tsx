import Image from "next/image";
import moiz from "@/app/assets/moiz-pic.webp";
import { MotionScale } from "../motion";
import HeroName from "./hero-name";
import HeroUnderneath from "./hero-underneath";

type HeroBackgroundProps = {
    children?: React.ReactNode;
    className?: string;
};

export default function HeroBackground({
    children,
    className = "",
}: HeroBackgroundProps) {
    return (
        <section
            className={`relative flex h-[calc(100svh-var(--nav-h))] min-h-[500px] flex-col overflow-clip bg-paper ${className}`}
        >
            {/* ARCH — a doorway behind the portrait, so the dark shirt reads against warmth */}
            <div
                aria-hidden
                className="hero-arch absolute bottom-0 left-1/2 h-[93%] w-[min(78vw,470px)] -translate-x-1/2 rounded-t-full bg-[linear-gradient(to_bottom,var(--accent),color-mix(in_oklab,var(--accent)_72%,var(--paper))_55%,color-mix(in_oklab,var(--accent)_20%,var(--paper)))] md:w-[min(35vw,500px)]"
            />

            {/* TITLE — sits behind the portrait, split around a centered gap */}
            <div aria-hidden className="absolute inset-0 z-10">
                <HeroName rise />
            </div>
            <h1 className="sr-only">Moiz Latif</h1>

            {/* UNDERNEATH — the pointer lens */}
            <HeroUnderneath />

            {/* PORTRAIT — in front of everything, anchored to the bottom */}
            <div className="pointer-events-none absolute inset-0 z-20">
                <div className="absolute bottom-0 left-1/2 h-full w-[min(115vw,820px)] -translate-x-1/2 max-md:bottom-[130px] max-md:h-[calc(91%-4vw-130px)] max-md:[mask-image:linear-gradient(to_bottom,#000_72%,transparent)] md:w-[min(62vw,820px)] md:portrait:w-[min(78vw,820px)] [@media(min-width:1024px)_and_(max-aspect-ratio:3/2)]:h-[90%]">
                    <MotionScale className="absolute inset-0 origin-bottom">
                        <Image
                            src={moiz}
                            alt="Moiz Latif"
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 62vw"
                            className="object-contain object-bottom"
                        />
                    </MotionScale>
                </div>
            </div>

            {/* CONTENT */}
            <div className="relative z-30 flex-1">{children}</div>
        </section>
    );
}
