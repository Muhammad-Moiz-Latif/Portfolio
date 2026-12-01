"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { useFocusTrap } from "./use-focus-trap";

type ProjectGalleryProps = {
    images: StaticImageData[];
    name: string;
    alt: string;
    /** `sizes` hint for the inline carousel images. */
    sizes: string;
    /** Frame aspect ratio (width / height); defaults to the first image's. */
    aspect?: number;
    /** Extra classes for the controls row (e.g. a gutter when the frame bleeds). */
    controlsClassName?: string;
    /** Border colour / radius / shadow classes for the carousel frame. */
    className?: string;
};

const EASE_OUT = "ease-[cubic-bezier(0.23,1,0.32,1)]";

const ctrlBtn = `flex size-11 items-center justify-center rounded-full border border-current/25 transition-[transform,border-color,background-color] duration-150 ${EASE_OUT} active:scale-[0.96] [@media(hover:hover)]:hover:border-current/60 [@media(hover:hover)]:hover:bg-current/10`;

const lightboxBtn = `absolute z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white/90 transition-[transform,border-color,background-color] duration-150 ${EASE_OUT} active:scale-[0.96] [@media(hover:hover)]:hover:border-white/70 [@media(hover:hover)]:hover:bg-black/70`;

/** Cover when the image matches the frame; contain when it would crop badly. */
function fitFor(img: StaticImageData, frame: number) {
    const ratio = img.width / img.height;
    return Math.abs(ratio / frame - 1) <= 0.15
        ? "object-cover object-top"
        : "object-contain object-center";
}

function Dots({
    count,
    active,
    onSelect,
    light = false,
}: {
    count: number;
    active: number;
    onSelect: (index: number) => void;
    light?: boolean;
}) {
    return (
        <div className={`flex items-center ${light ? "text-white" : ""}`}>
            {Array.from({ length: count }, (_, idx) => (
                <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect(idx);
                    }}
                    aria-label={`Go to image ${idx + 1}`}
                    aria-current={idx === active}
                    className="group flex h-11 items-center px-1"
                >
                    <span
                        className={`block h-[3px] rounded-full bg-current transition-[width,opacity] duration-200 ${EASE_OUT} ${
                            idx === active
                                ? "w-7 opacity-100"
                                : "w-3.5 opacity-30 [@media(hover:hover)]:group-hover:opacity-60"
                        }`}
                    />
                </button>
            ))}
        </div>
    );
}

/**
 * Image carousel with a full-screen lightbox. Only the active image and its
 * two neighbours are mounted, so off-screen screenshots aren't fetched early.
 * Controls sit below the frame so they never cover the screenshot.
 */
export default function ProjectGallery({
    images,
    name,
    alt,
    sizes,
    aspect = images[0].width / images[0].height,
    controlsClassName = "",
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
            <div className="w-full">
                <div
                    className={`relative w-full overflow-hidden ${className}`}
                    style={{ aspectRatio: aspect }}
                >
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
                                    className={`absolute inset-0 transition-opacity duration-300 ${EASE_OUT} ${
                                        idx === activeIndex ? "opacity-100" : "opacity-0"
                                    }`}
                                    aria-hidden={idx !== activeIndex}
                                >
                                    <Image
                                        src={img}
                                        alt={`${alt} — view ${idx + 1}`}
                                        fill
                                        sizes={sizes}
                                        className={fitFor(img, aspect)}
                                        placeholder="blur"
                                    />
                                </div>
                            ) : null,
                        )}
                    </div>

                    {/* Touch devices have no zoom cursor, so say what a tap does */}
                    <span
                        aria-hidden
                        className="pointer-events-none absolute bottom-2 right-2 z-10 hidden items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white [@media(hover:none)]:flex"
                    >
                        <FiMaximize2 /> Enlarge
                    </span>
                </div>

                {hasMultiple && (
                    <div className={`mt-2 flex items-center justify-between gap-4 ${controlsClassName}`}>
                        <span className="sr-only" aria-live="polite">
                            Image {activeIndex + 1} of {count}
                        </span>

                        <Dots
                            count={count}
                            active={activeIndex}
                            onSelect={setActiveIndex}
                        />

                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={goPrev}
                                aria-label="Previous image"
                                className={ctrlBtn}
                            >
                                <FiChevronLeft className="text-lg" />
                            </button>
                            <button
                                type="button"
                                onClick={goNext}
                                aria-label="Next image"
                                className={ctrlBtn}
                            >
                                <FiChevronRight className="text-lg" />
                            </button>
                        </div>
                    </div>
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
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 outline-none sm:p-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                setLightboxOpen(false);
                            }}
                            aria-label="Close enlarged view"
                            data-autofocus
                            className={`${lightboxBtn} right-4 top-4 sm:right-6 sm:top-6`}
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
                                    className={`${lightboxBtn} left-3 top-1/2 -translate-y-1/2 sm:left-6`}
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
                                    className={`${lightboxBtn} right-3 top-1/2 -translate-y-1/2 sm:right-6`}
                                >
                                    <FiChevronRight className="text-lg" />
                                </button>
                            </>
                        )}

                        {/* Stop propagation so clicks on the image don't close */}
                        <m.div
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-[1500px]"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                        >
                            <div className="relative h-[78svh] w-full">
                                {images.map((img, idx) =>
                                    isNear(idx) ? (
                                        <div
                                            key={idx}
                                            className={`absolute inset-0 transition-opacity duration-300 ${EASE_OUT} ${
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
                                <div className="mt-2 flex justify-center">
                                    <Dots
                                        light
                                        count={count}
                                        active={activeIndex}
                                        onSelect={setActiveIndex}
                                    />
                                </div>
                            )}
                        </m.div>
                    </m.div>
                )}
            </AnimatePresence>
        </>
    );
}
