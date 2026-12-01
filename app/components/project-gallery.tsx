"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFocusTrap } from "./use-focus-trap";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

type ProjectGalleryProps = {
    images: StaticImageData[];
    name: string;
    alt: string;
    /** `sizes` hint for the inline carousel images. */
    sizes: string;
    /** Sizing / border colour / shadow classes for the carousel frame. */
    className?: string;
};

const arrowBase =
    "absolute top-1/2 z-10 flex -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white/85 backdrop-blur-md hover:border-white/70 hover:bg-black/60 hover:text-white";

function Dots({
    count,
    active,
    onSelect,
    className,
}: {
    count: number;
    active: number;
    onSelect: (index: number) => void;
    className: string;
}) {
    return (
        <div className={className}>
            {Array.from({ length: count }, (_, idx) => (
                <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect(idx);
                    }}
                    aria-label={`Go to image ${idx + 1}`}
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                        idx === active
                            ? "w-6 bg-white"
                            : "w-3 bg-white/40 hover:bg-white/70"
                    }`}
                />
            ))}
        </div>
    );
}

/**
 * Image carousel with a full-screen lightbox. Only the active image and its
 * two neighbours are mounted, so off-screen screenshots aren't fetched early.
 */
export default function ProjectGallery({
    images,
    name,
    alt,
    sizes,
    className = "",
}: ProjectGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);

    useFocusTrap(lightboxOpen, dialogRef);

    const count = images.length;
    const hasMultiple = count > 1;

    const isNear = (idx: number) =>
        idx === activeIndex ||
        idx === (activeIndex + 1) % count ||
        idx === (activeIndex - 1 + count) % count;

    const goPrev = useCallback(
        () => setActiveIndex((prev) => (prev - 1 + count) % count),
        [count],
    );
    const goNext = useCallback(
        () => setActiveIndex((prev) => (prev + 1) % count),
        [count],
    );

    // Lock body scroll while the lightbox is open; Esc closes, arrows navigate.
    useEffect(() => {
        if (!lightboxOpen) return;

        const original = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setLightboxOpen(false);
            if (!hasMultiple) return;
            if (e.key === "ArrowLeft") goPrev();
            if (e.key === "ArrowRight") goNext();
        };

        window.addEventListener("keydown", onKey);

        return () => {
            document.body.style.overflow = original;
            window.removeEventListener("keydown", onKey);
        };
    }, [lightboxOpen, hasMultiple, goPrev, goNext]);

    return (
        <>
            <div className={`relative overflow-hidden border ${className}`}>
                {/* Clickable layer — opens the lightbox */}
                <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Open ${name} image ${activeIndex + 1} in full view`}
                    className="absolute inset-0 z-0 cursor-zoom-in"
                >
                    <span className="sr-only">Enlarge image</span>
                </button>

                <div className="pointer-events-none absolute inset-0">
                    {images.map((img, idx) =>
                        isNear(idx) ? (
                            <div
                                key={idx}
                                className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                                    idx === activeIndex ? "opacity-100" : "opacity-0"
                                }`}
                                aria-hidden={idx !== activeIndex}
                            >
                                <Image
                                    src={img}
                                    alt={`${alt} — view ${idx + 1}`}
                                    fill
                                    sizes={sizes}
                                    className="object-cover object-center"
                                    placeholder="blur"
                                />
                            </div>
                        ) : null,
                    )}
                </div>

                {/* Bottom gradient for indicator legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />

                {hasMultiple && (
                    <>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                goPrev();
                            }}
                            aria-label="Previous image"
                            className={`${arrowBase} left-3 size-10 transition-all sm:left-4`}
                        >
                            <FiChevronLeft className="text-base" />
                        </button>

                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                goNext();
                            }}
                            aria-label="Next image"
                            className={`${arrowBase} right-3 size-10 transition-all sm:right-4`}
                        >
                            <FiChevronRight className="text-base" />
                        </button>

                        <Dots
                            count={count}
                            active={activeIndex}
                            onSelect={setActiveIndex}
                            className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center gap-2 pb-4"
                        />
                    </>
                )}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxOpen && (
                    <m.div
                        key={`${name}-lightbox`}
                        ref={dialogRef}
                        tabIndex={-1}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${name} enlarged view`}
                        onClick={() => setLightboxOpen(false)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 outline-none backdrop-blur-sm sm:p-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setLightboxOpen(false);
                            }}
                            aria-label="Close enlarged view"
                            data-autofocus
                            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white/85 backdrop-blur-md transition-colors hover:border-white/70 hover:bg-black/60 hover:text-white sm:right-6 sm:top-6"
                        >
                            <FiX className="text-lg" />
                        </button>

                        {hasMultiple && (
                            <>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        goPrev();
                                    }}
                                    aria-label="Previous image"
                                    className={`${arrowBase} left-3 size-11 transition-colors sm:left-6`}
                                >
                                    <FiChevronLeft className="text-lg" />
                                </button>

                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        goNext();
                                    }}
                                    aria-label="Next image"
                                    className={`${arrowBase} right-3 size-11 transition-colors sm:right-6`}
                                >
                                    <FiChevronRight className="text-lg" />
                                </button>
                            </>
                        )}

                        {/* Stop propagation so clicks on the image don't close */}
                        <m.div
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-h-[88svh] w-full max-w-[1400px]"
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.97 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="relative aspect-[2600/1200] w-full overflow-hidden border border-white/15 shadow-[0_35px_120px_-30px_rgba(0,0,0,0.9)]">
                                {images.map((img, idx) =>
                                    isNear(idx) ? (
                                        <div
                                            key={idx}
                                            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                                                idx === activeIndex
                                                    ? "opacity-100"
                                                    : "opacity-0"
                                            }`}
                                            aria-hidden={idx !== activeIndex}
                                        >
                                            <Image
                                                src={img}
                                                alt={`${alt} — enlarged view ${idx + 1}`}
                                                fill
                                                sizes="100vw"
                                                className="object-contain"
                                                placeholder="blur"
                                            />
                                        </div>
                                    ) : null,
                                )}
                            </div>

                            {hasMultiple && (
                                <Dots
                                    count={count}
                                    active={activeIndex}
                                    onSelect={setActiveIndex}
                                    className="mt-4 flex items-center justify-center gap-2"
                                />
                            )}
                        </m.div>
                    </m.div>
                )}
            </AnimatePresence>
        </>
    );
}
