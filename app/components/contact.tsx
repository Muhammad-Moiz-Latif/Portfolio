"use client";

import {
    FiArrowUpRight,
    FiFileText,
    FiGithub,
    FiLinkedin,
    FiMail,
    FiInstagram,
} from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { serif } from "@/app/fonts";
import { MotionReveal, MotionStagger, MotionItem } from "./motion";
import { useCallback, useRef, useState } from "react";
import { useFocusTrap } from "./use-focus-trap";
import LocalTime from "./local-time";

const EMAIL = "moizlatif4137@gmail.com";

const contacts: {
    label: string;
    value: string;
    href: string;
    Icon: IconType;
    download?: boolean;
}[] = [
        {
            label: "Email",
            value: EMAIL,
            href: `mailto:${EMAIL}`,
            Icon: FiMail,
        },
        {
            label: "Résumé",
            value: "Download PDF",
            href: "/resume.pdf", // put the file in /public/resume.pdf
            Icon: FiFileText,
            download: true,
        },
        {
            label: "LinkedIn",
            value: "linkedin.com/in/moiz-latif-872414253",
            href: "https://www.linkedin.com/in/moiz-latif-872414253/",
            Icon: FiLinkedin,
        },
        {
            label: "Instagram",
            value: "instagram.com/moizlatiff",
            href: "https://www.instagram.com/moizlatiff/",
            Icon: FiInstagram,
        },
        {
            label: "GitHub",
            value: "github.com/Muhammad-Moiz-Latif",
            href: "https://github.com/Muhammad-Moiz-Latif",
            Icon: FiGithub,
        },
        {
            label: "X",
            value: "@tusapyo",
            href: "https://x.com/tusapyo",
            Icon: FaXTwitter,
        },
    ];

export default function Contact() {
    const [contactChoiceOpen, setContactChoiceOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const copyTimer = useRef<number | undefined>(undefined);
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeDialog = useCallback(() => setContactChoiceOpen(false), []);

    useFocusTrap(contactChoiceOpen, dialogRef, closeDialog);

    return (
        <section
            id="contact"
            className="relative flex min-h-dvh overflow-x-clip bg-ink text-paper lg:h-svh lg:min-h-[580px]"
        >
            <div className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col px-6 py-6 lg:px-14 lg:py-5">
                {/* MAIN: statement on the left, ways to reach me on the right */}
                <div className="grid min-h-0 flex-1 grid-cols-1 content-center gap-10 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20 lg:py-2">
                    <MotionReveal>
                        <h2
                            className={`${serif.className} text-[clamp(2.75rem,min(6.2vw,12vh),6rem)] leading-[0.88] tracking-[-0.03em]`}
                        >
                            Have something
                            <br />
                            worth <em className="text-accent">building?</em>
                        </h2>

                        <p className="mt-5 max-w-[470px] text-sm leading-6 text-paper/70 tall:mt-8 tall:text-base tall:leading-7">
                            Open to full-time roles and to freelance or contract work.
                            Whether it&apos;s a product that needs a developer, a
                            problem worth solving, or simply a conversation about an
                            idea, I&apos;d like to hear about it.
                        </p>

                        <button
                            type="button"
                            onClick={() => setContactChoiceOpen(true)}
                            className="group relative mt-6 flex h-12 w-full max-w-[340px] items-center justify-between overflow-hidden rounded-full border border-paper/30 pl-6 pr-[5px] text-xs font-medium uppercase tracking-[0.22em] transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] hover:border-accent tall:mt-9"
                        >
                            <span
                                aria-hidden
                                className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:translate-y-0"
                            />
                            <span className="relative z-10">Start a conversation</span>
                            <span
                                aria-hidden
                                className="relative z-10 flex size-9 items-center justify-center rounded-full bg-accent text-paper transition-[transform,background-color,color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:rotate-45 [@media(hover:hover)]:group-hover:bg-paper [@media(hover:hover)]:group-hover:text-accent"
                            >
                                <FiArrowUpRight />
                            </span>
                        </button>
                    </MotionReveal>

                        {/* RIGHT — links */}
                        <MotionStagger className="border-t border-paper/15">
                            {contacts.map(
                                ({ label, value, href, Icon, download }) => {
                                    const external = href.startsWith("http");

                                    return (
                                        <MotionItem key={label}>
                                            <a
                                                href={href}
                                                onClick={
                                                    label === "Email"
                                                        ? async () => {
                                                            try {
                                                                await navigator.clipboard.writeText(EMAIL);
                                                                setCopied(true);
                                                                window.clearTimeout(copyTimer.current);
                                                                copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
                                                            } catch {
                                                                /* the mailto: link still opens */
                                                            }
                                                        }
                                                        : undefined
                                                }
                                                download={download}
                                                target={external ? "_blank" : undefined}
                                                rel={
                                                    external
                                                        ? "noopener noreferrer"
                                                        : undefined
                                                }
                                                className="group grid grid-cols-[28px_90px_1fr_auto] items-center gap-3 border-b border-paper/15 py-[clamp(0.55rem,1.75vh,1.1rem)] transition-colors duration-300 hover:text-accent"
                                            >
                                                <Icon className="text-[15px] text-paper/60 transition-colors group-hover:text-accent" />

                                                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                                                    {label}
                                                </span>

                                                <span className="hidden truncate text-sm text-paper/70 transition-colors group-hover:text-accent min-[400px]:block">
                                                    {label === "Email" && copied ? "Copied to clipboard" : value}
                                                </span>

                                                <FiArrowUpRight className="text-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                            </a>
                                        </MotionItem>
                                    );
                                },
                            )}
                        </MotionStagger>
                </div>

                {/* FOOTER */}
                <div className="shrink-0">
                    <p
                        aria-hidden
                        className={`${serif.className} select-none overflow-hidden whitespace-nowrap pb-1 text-[clamp(4rem,min(16vw,25vh),15rem)] leading-[0.82] tracking-[-0.035em] text-paper/[0.07]`}
                    >
                        Moiz Latif<span className="text-accent/50">.</span>
                    </p>

                    <div className="flex flex-col gap-4 border-t border-paper/15 pb-[env(safe-area-inset-bottom)] pt-3 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm text-paper/70">
                            Moiz Latif, full-stack developer
                        </span>

                        <LocalTime />

                        <div className="flex items-center gap-5">
                            <span className="text-sm text-paper/70">
                                © {new Date().getFullYear()}
                            </span>

                            <a
                                href="#top"
                                className="group flex h-11 items-center gap-3 rounded-full border border-paper/30 pl-5 pr-1.5 text-sm font-medium text-paper transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] [@media(hover:hover)]:hover:border-accent"
                            >
                                Back to top
                                <span
                                    aria-hidden
                                    className="flex size-8 items-center justify-center rounded-full bg-accent text-paper transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:-translate-y-0.5"
                                >
                                    ↑
                                </span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* CONTACT CHOICE DIALOG (fixed, out of the layout flow) */}
                {contactChoiceOpen && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="contact-choice-title"
                        ref={dialogRef}
                        tabIndex={-1}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 outline-none"
                        onClick={() => setContactChoiceOpen(false)}
                    >
                        <div
                            className="max-h-[90dvh] w-full max-w-md overflow-y-auto border border-paper/20 bg-ink p-6 text-paper"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="flex items-start justify-between gap-6">
                                <div>
                                    <h3
                                        id="contact-choice-title"
                                        className={`${serif.className} text-3xl leading-none`}
                                    >
                                        Choose a way to reach me.
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setContactChoiceOpen(false)}
                                    aria-label="Close contact options"
                                    data-autofocus
                                    className="text-paper/60 transition-colors hover:text-paper"
                                >
                                    ×
                                </button>
                            </div>

                            <div className="mt-7 grid gap-3">
                                <a
                                    href={`mailto:${EMAIL}`}
                                    className="border border-paper/20 px-4 py-3 text-xs uppercase tracking-[0.18em] transition-colors hover:border-accent hover:text-accent"
                                >
                                    Email me · {EMAIL}
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/moiz-latif-872414253/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="border border-paper/20 px-4 py-3 text-xs uppercase tracking-[0.18em] transition-colors hover:border-accent hover:text-accent"
                                >
                                    Message me on LinkedIn
                                </a>
                            </div>

                            <button
                                type="button"
                                onClick={() => setContactChoiceOpen(false)}
                                className="mt-5 text-xs uppercase tracking-[0.2em] text-paper/60 transition-colors hover:text-paper"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}