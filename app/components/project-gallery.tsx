"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import { useFocusTrap } from "./use-focus-trap";

type ProjectGalleryProps = {
    images: StaticImageData[];
    /** One short name per image, same order. Used for accessible labels only. */
    captions: string[];
    name: string;
    alt: string;
    /** `sizes` hint for the main carousel image. */
    sizes: string;
    /** Frame aspect ratio (width / height); defaults to the first image's. */
    aspect?: number;
};

const EASE_OUT = "ease-[cubic-bezier(0.23,1,0.32,1)]";

const roundButton = `flex items-center justify-center rounded-full border border-white/30 bg-black/60 text-white transition-[transform,background-color,border-color] duration-150 ${EASE_OUT} active:scale-[0.94] [@media(hover:hover)]:hover:border-white/80 [@media(hover:hover)]:hover:bg-black/80`;

/** Cover when the image matches the frame; contain when it would crop badly. */
function fitFor(img: StaticImageData, frame: number) {
    const ratio = img.width / img.height;
    return Math.abs(ratio / frame - 1) <= 0.25
        ? "object-cover object-top"
        : "object-contain object-center";
}

const noopSubscribe = () => () => {};

/**
 * Screenshot gallery: a framed image with previous / next buttons, a row of
 * thumbnails, swipe and arrow-key support, and a full-screen viewer. Only the
 * active image and its neighbours are mounted in the frame.
 */
export default function ProjectGallery({
    images,
    captions,
    name,
    alt,
    sizes,
    aspect = images[0].width / images[0].height,
}: ProjectGalleryProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);
    const swipe = useRef<number | null>(null);

    // The viewer is portaled to <body>; false on the server and during hydration.
    const mounted = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );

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

    // Lock body scroll while the viewer is open; Esc closes, arrows navigate.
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
        if (!hasMultiple || lightboxOpen) return;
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
        swipe.current = e.pointerType === "mouse" ? null : e.clientX;
    };
    const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
        const start = swipe.current;
        swipe.current = null;
        if (start === null || !hasMultiple) return;
        const dx = e.clientX - start;
        if (Math.abs(dx) <= 48) return;
        if (dx < 0) goNext();
        else goPrev();
        const stop = (ev: Event) => ev.stopPropagation();
        window.addEventListener("click", stop, { capture: true, once: true });
        window.setTimeout(() => window.removeEventListener("click", stop, true), 0);
    };

    const viewer = (
        <AnimatePresence>
            {lightboxOpen && (
                <m.div
                    key={`${name}-viewer`}
                    ref={dialogRef}
                    tabIndex={-1}
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${name} enlarged view`}
                    onClick={() => setLightboxOpen(false)}
                    className="fixed inset-0 z-[100] bg-black/95 outline-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* The image gets its own box, clear of every control */}
                    <m.div
                        className="pointer-events-none absolute inset-x-3 bottom-20 top-20 sm:inset-x-24 sm:bottom-8"
                        initial={{ scale: 0.98 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.98 }}
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    >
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
                                        alt={`${alt}: ${captions[idx]}, enlarged`}
                                        fill
                                        sizes="100vw"
                                        className="object-contain"
                                        placeholder="blur"
                                    />
                                </div>
                            ) : null,
                        )}
                    </m.div>

                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setLightboxOpen(false);
                        }}
                        aria-label="Close enlarged view"
                        data-autofocus
                        className={`${roundButton} absolute right-4 top-4 size-11`}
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
                                className={`${roundButton} absolute bottom-4 left-4 size-12 sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2`}
                            >
                                <FiChevronLeft className="text-xl" />
                            </button>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    goNext();
                                }}
                                aria-label="Next image"
                                className={`${roundButton} absolute bottom-4 right-4 size-12 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2`}
                            >
                                <FiChevronRight className="text-xl" />
                            </button>
                        </>
                    )}
                </m.div>
            )}
        </AnimatePresence>
    );

    return (
        <>
            <div className="w-full" onKeyDown={onKeyDown}>
                <div
                    className="relative w-full overflow-hidden rounded-lg border border-(--w-ink)/15 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.45)]"
                    style={{ aspectRatio: aspect, touchAction: "pan-y" }}
                    onPointerDown={onPointerDown}
                    onPointerUp={onPointerUp}
                >
                    {/* Clickable layer: opens the viewer */}
                    <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Open ${name}: ${captions[activeIndex]} in full view`}
                        className="absolute inset-0 z-0 cursor-zoom-in"
                    />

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
                                        alt={`${alt}: ${captions[idx]}`}
                                        fill
                                        sizes={sizes}
                                        className={fitFor(img, aspect)}
                                        placeholder="blur"
                                    />
                                </div>
                            ) : null,
                        )}
                    </div>

                    {hasMultiple && (
                        <>
                            <button
                                type="button"
                                onClick={goPrev}
                                aria-label="Previous image"
                                className={`${roundButton} absolute left-2 top-1/2 z-10 size-11 -translate-y-1/2 sm:left-3`}
                            >
                                <FiChevronLeft className="text-xl" />
                            </button>
                            <button
                                type="button"
                                onClick={goNext}
                                aria-label="Next image"
                                className={`${roundButton} absolute right-2 top-1/2 z-10 size-11 -translate-y-1/2 sm:right-3`}
                            >
                                <FiChevronRight className="text-xl" />
                            </button>
                        </>
                    )}

                    {/* Touch devices have no zoom cursor */}
                    <span
                        aria-hidden
                        className="pointer-events-none absolute bottom-2 right-2 z-10 hidden size-8 items-center justify-center rounded-full bg-black/60 text-white [@media(hover:none)]:flex"
                    >
                        <FiMaximize2 />
                    </span>
                </div>

                {hasMultiple && (
                    <ul className="mt-3 flex justify-center gap-2.5">
                        {images.map((img, idx) => {
                            const on = idx === activeIndex;
                            return (
                                <li key={idx} className="min-w-0">
                                    <button
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        aria-label={`Show ${captions[idx]}`}
                                        aria-current={on}
                                        style={{ aspectRatio: aspect }}
                                        className={`relative block h-[clamp(36px,7.4vh,64px)] max-w-full overflow-hidden rounded outline-2 outline-offset-2 transition-[opacity,outline-color,transform] duration-200 ${EASE_OUT} active:scale-[0.96] ${
                                            on
                                                ? "opacity-100 outline outline-current"
                                                : "opacity-55 outline outline-transparent [@media(hover:hover)]:hover:opacity-100"
                                        }`}
                                    >
                                        <Image
                                            src={img}
                                            alt=""
                                            fill
                                            sizes="160px"
                                            className="object-cover object-top"
                                        />
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>

            {mounted && createPortal(viewer, document.body)}
        </>
    );
}
