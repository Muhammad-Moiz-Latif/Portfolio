"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { useFocusTrap } from "./use-focus-trap";

type ProjectGalleryProps = {
    images: StaticImageData[];
    /** One short caption per image, same order. */
    captions: string[];
    name: string;
    alt: string;
    /** `sizes` hint for the main carousel image. */
    sizes: string;
    /** Frame aspect ratio (width / height); defaults to the first image's. */
    aspect?: number;
    /** Border colour / radius / shadow classes for the main frame. */
    className?: string;
    /** Extra classes for the filmstrip row (e.g. a gutter when the frame bleeds). */
    stripClassName?: string;
};

const EASE_OUT = "ease-[cubic-bezier(0.23,1,0.32,1)]";

const lightboxBtn = `absolute z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white/90 transition-[transform,border-color,background-color] duration-150 ${EASE_OUT} active:scale-[0.96] [@media(hover:hover)]:hover:border-white/70 [@media(hover:hover)]:hover:bg-black/70`;

/** Cover when the image matches the frame; contain when it would crop badly. */
function fitFor(img: StaticImageData, frame: number) {
    const ratio = img.width / img.height;
    return Math.abs(ratio / frame - 1) <= 0.25
        ? "object-cover object-top"
        : "object-contain object-center";
}

/**
 * Screenshot gallery: a large frame plus a captioned filmstrip. Click a
 * thumbnail (or swipe, or use the arrow keys) to change view; click the frame
 * for the lightbox. Only the active image and its neighbours are mounted in
 * the frame, so off-screen screenshots aren't fetched early.
 */
export default function ProjectGallery({
    images,
    captions,
    name,
    alt,
    sizes,
    aspect = images[0].width / images[0].height,
    className = "",
    stripClassName = "",
}: ProjectGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);
    const swipe = useRef<{ x: number; moved: boolean } | null>(null);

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

        const onKey = (e: globalThis.KeyboardEvent) => {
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

    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (!hasMultiple) return;
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            goPrev();
        }
        if (e.key === "ArrowRight") {
            e.preventDefault();
            goNext();
        }
    };

    // Swipe on touch / pen: a horizontal drag changes view and suppresses the click.
    const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType === "mouse") return;
        swipe.current = { x: e.clientX, moved: false };
    };
    const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
        const s = swipe.current;
        swipe.current = null;
        if (!s || !hasMultiple) return;
        const dx = e.clientX - s.x;
        if (Math.abs(dx) > 48) {
            s.moved = true;
            if (dx < 0) goNext();
            else goPrev();
            // Swallow the click that follows a swipe.
            const stop = (ev: Event) => ev.stopPropagation();
            window.addEventListener("click", stop, { capture: true, once: true });
            window.setTimeout(() => window.removeEventListener("click", stop, true), 0);
        }
    };

    return (
        <>
            <div className="w-full" onKeyDown={onKeyDown}>
                <div
                    className={`relative w-full overflow-hidden ${className}`}
                    style={{ aspectRatio: aspect, touchAction: "pan-y" }}
                    onPointerDown={onPointerDown}
                    onPointerUp={onPointerUp}
                >
                    {/* Clickable layer — opens the lightbox */}
                    <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Open ${name}: ${captions[activeIndex]} in full view`}
                        className="absolute inset-0 z-0 cursor-zoom-in"
                    >
                        <span className="sr-only">Enlarge image</span>
                    </button>

                    <div className="pointer-events-none absolute inset-0">
                        {images.map((img, idx) =>
                            isNear(idx) ? (
                                <div
                                    key={idx}
                                    className={`absolute inset-0 transition-[opacity,transform] duration-300 ${EASE_OUT} ${
                                        idx === activeIndex
                                            ? "scale-100 opacity-100"
                                            : "scale-[1.015] opacity-0"
                                    }`}
                                    aria-hidden={idx !== activeIndex}
                                >
                                    <Image
                                        src={img}
                                        alt={`${alt} — ${captions[idx]}`}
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
                    <div className={`mt-4 ${stripClassName}`}>
                        <p
                            className="mb-2.5 text-sm font-medium"
                            aria-live="polite"
                        >
                            {captions[activeIndex]}
                        </p>

                        <ul
                            className="grid gap-2"
                            style={{
                                gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
                            }}
                        >
                            {images.map((img, idx) => {
                                const on = idx === activeIndex;
                                return (
                                    <li key={idx}>
                                        <button
                                            type="button"
                                            onClick={() => setActiveIndex(idx)}
                                            aria-label={`Show ${captions[idx]}`}
                                            aria-current={on}
                                            style={{ aspectRatio: aspect }}
                                            className={`group relative block min-h-11 w-full overflow-hidden rounded-md outline-2 outline-offset-2 transition-[opacity,outline-color,transform] duration-200 ${EASE_OUT} active:scale-[0.97] ${
                                                on
                                                    ? "opacity-100 outline outline-current"
                                                    : "opacity-60 outline outline-transparent [@media(hover:hover)]:hover:opacity-100"
                                            }`}
                                        >
                                            <Image
                                                src={img}
                                                alt=""
                                                fill
                                                sizes="180px"
                                                className="object-cover object-top"
                                            />
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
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
                                                alt={`${alt} — ${captions[idx]}, enlarged`}
                                                fill
                                                sizes="100vw"
                                                className="object-contain"
                                                placeholder="blur"
                                            />
                                        </div>
                                    ) : null,
                                )}
                            </div>

                            <p className="mt-3 text-center text-sm text-white/80">
                                {captions[activeIndex]}
                            </p>
                        </m.div>
                    </m.div>
                )}
            </AnimatePresence>
        </>
    );
}
