import type { StaticImageData } from "next/image";

import devflow_1 from "@/app/assets/devflow-01.webp";
import devflow_2 from "@/app/assets/devflow-02.webp";
import devflow_3 from "@/app/assets/devflow-03.webp";
import devflow_4 from "@/app/assets/devflow-04.webp";
import devflow_5 from "@/app/assets/devflow-05.webp";
import gizmo_1 from "@/app/assets/gizmo-01.webp";
import gizmo_2 from "@/app/assets/gizmo-02.webp";
import gizmo_3 from "@/app/assets/gizmo-03.webp";
import gizmo_4 from "@/app/assets/gizmo-04.webp";
import gizmo_5 from "@/app/assets/gizmo-05.webp";
import postvault_1 from "@/app/assets/postvault-01.webp";
import postvault_2 from "@/app/assets/postvault-02.webp";
import postvault_3 from "@/app/assets/postvault-03.webp";
import postvault_4 from "@/app/assets/postvault-04.webp";
import postvault_5 from "@/app/assets/postvault-05.webp";
import axion_1 from "@/app/assets/axion-01.webp";
import axion_2 from "@/app/assets/axion-02.webp";
import axion_3 from "@/app/assets/axion-03.webp";
import axion_4 from "@/app/assets/axion-04.webp";
import axion_5 from "@/app/assets/axion-05.webp";
import movielyzer_1 from "@/app/assets/movielyzer-01.webp";
import movielyzer_2 from "@/app/assets/movielyzer-02.webp";
import movielyzer_3 from "@/app/assets/movielyzer-03.webp";
import movielyzer_4 from "@/app/assets/movielyzer-04.webp";
import movielyzer_5 from "@/app/assets/movielyzer-05.webp";


/** Each project is shown in its own world, sampled from what it shipped. */
export type World = {
    ground: string;
    ink: string;
    /** Fill colour (buttons, active chip). */
    accent: string;
    /** Text on top of the accent fill. */
    onAccent: string;
    /** Accent as text/line on the ground (must hold contrast there). */
    accentText: string;
    /** Background motif drawn behind the spread. */
    motif: "blueprint" | "lime" | "paper" | "scan" | "wave";
};

export type Project = {
    number: string;
    name: string;
    category: string;
    /** How the band above the spread introduces it, without saying its name. */
    teaser: { pitch: string; hook: string };
    /** The hard problem in a few words, for the work intro. */
    challenge: string;
    year: string;
    tagline: string;
    description: string;
    problem: string;
    built: string[];
    engineering: string[];
    stack: string[];
    deployed?: string;
    href: string;
    github: string;
    images: StaticImageData[];
    /** One short caption per image, same order. */
    captions: string[];
    /** Frame ratio (w/h) when the screenshots differ; defaults to the first image. */
    frameAspect?: number;
    imageAlt: string;
    accentLabel: string;
    world: World;
};

export const projects: Project[] = [
    {
        number: "01",
        name: "DevFlow",
        category: "REAL-TIME COLLABORATION",
        challenge: "Keeping a whole team's board in sync.",
        teaser: {
            pitch: "a real-time collaboration platform",
            hook: "Cards, cursors and drags move for the whole team, live.",
        },
        year: "2026",

        tagline:
            "A project management platform where the board behaves like a shared workspace — not a collection of stale browser states.",

        description:
            "A full-stack, multi-tenant project management platform inspired by tools like Linear and Jira, built around real-time collaboration.",

        problem:
            "Traditional project boards become disconnected when several people work at the same time. DevFlow was designed around the idea that every meaningful change — from moving an issue to moving a cursor — should be visible to the rest of the team immediately.",

        built: [
            "Multi-tenant workspaces with member roles and invitations",
            "Kanban boards with issue lifecycle management",
            "Live presence, cursor movement and ghost dragging",
            "Threaded issue comments, labels and priorities",
            "Async notifications and activity processing",
            "Email/password authentication and Google OAuth",
        ],

        engineering: [
            "Socket.io rooms synchronize active project boards across connected clients.",
            "Redis stores shared presence and acts as the pub/sub layer behind horizontally scalable WebSockets.",
            "BullMQ moves notifications and background activity away from the request cycle.",
            "PostgreSQL persists the final source of truth while TanStack Query reconciles client state after real-time updates.",
        ],

        stack: ["React","TypeScript","Redux Toolkit","Zustand","React Query","React Router","Tailwind CSS","WebSockets","Socket.io","Redis","BullMQ","PostgreSQL","Drizzle ORM","Docker","Resend","Cloudflare"],

        deployed: "Frontend on Vercel · Backend on Render",

        href: "https://dev-flow-brown.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/DevFlow",

        images: [devflow_1, devflow_2, devflow_3, devflow_4, devflow_5],
        captions: ["Landing","Kanban board","Issue drawer","Dashboard","My issues"],
        imageAlt: "DevFlow real-time project management workspace",

        accentLabel: "REAL-TIME SYSTEM",

        world: {
            ground: "#f4f8fb",
            ink: "#08122a",
            accent: "#2f5be8",
            onAccent: "#ffffff",
            accentText: "#2347c9",
            motif: "blueprint",
        },
    },

    {
        number: "02",
        name: "Gizmo",
        category: "COMMERCE PLATFORM",
        challenge: "Getting from browsing to a paid order.",
        teaser: {
            pitch: "an e-commerce platform",
            hook: "From first browse to Stripe checkout, with its own admin console.",
        },
        year: "2025",

        tagline:
            "A technology marketplace that carries the complete journey from product discovery to payment — with an operational console behind it.",

        description:
            "A full-stack e-commerce platform for browsing, buying and managing technology products.",

        problem:
            "An e-commerce interface is only one part of the problem. The system also needs authentication, persistent product data, media management, checkout and tools for administrators to operate the marketplace.",

        built: [
            "Responsive product and category browsing",
            "Cart, wishlist and guest shopping flows",
            "Email/password and Google authentication",
            "Stripe-powered checkout",
            "Admin product and category management",
            "User management and approval workflows",
            "Dashboard metrics and Cloudinary media uploads",
        ],

        engineering: [
            "A separate React/Vite client communicates with an Express API rather than coupling storefront concerns to server logic.",
            "PostgreSQL provides the persistent commerce data model through Prisma.",
            "Stripe handles checkout while the backend owns the surrounding order flow.",
            "Cloudinary separates product-media storage from application data.",
        ],

        stack: ["React","Redux Toolkit","Vite","Express","REST APIs","JWT","Google OAuth","PostgreSQL","Prisma","Stripe","Cloudinary"],

        deployed: "Frontend on Vercel · Backend on Railway",

        href: "https://gizmo-jb17.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/Gizmo",

        images: [gizmo_1, gizmo_2, gizmo_3, gizmo_4, gizmo_5],
        captions: ["Home","Categories","Product page","Deal of the day","Contact"],
        imageAlt: "Gizmo technology marketplace storefront",

        accentLabel: "FULL-STACK COMMERCE",

        world: {
            ground: "#f7f7f5",
            ink: "#0b0b0b",
            accent: "#c8f03c",
            onAccent: "#0b0b0b",
            accentText: "#0b0b0b",
            motif: "lime",
        },
    },

    {
        number: "03",
        name: "PostVault",
        category: "SOCIAL PUBLISHING",
        challenge: "Keeping people signed in, safely.",
        teaser: {
            pitch: "a social publishing platform",
            hook: "Write, discover and follow, on sessions built to stay secure.",
        },
        year: "2025",

        tagline:
            "A publishing platform where writing, discovery and social interaction meet a security-conscious application architecture.",

        description:
            "A full-stack social publishing platform for creating, discovering and interacting with written content.",

        problem:
            "Publishing platforms need more than a post editor. They need identity, content ownership, discovery, social relationships and secure sessions that remain reliable as users move throughout the application.",

        built: [
            "Draft and published post workflows",
            "Rich posts with tags, media and author metadata",
            "Personalized publishing dashboard",
            "Like, comment, save and follow interactions",
            "Discovery pages and tag-based browsing",
            "Email verification and password reset",
            "Google OAuth authentication",
        ],

        engineering: [
            "Short-lived JWT access tokens are paired with refresh tokens for session continuity.",
            "Refresh handling is designed around secure cookies rather than exposing long-lived credentials to application code.",
            "React Query manages server state and keeps post interactions synchronized with cached data.",
            "Protected routes and backend access control separate public discovery from authenticated actions.",
        ],

        stack: ["React","TypeScript","Redux Toolkit","React Query","React Router","Tailwind CSS","REST APIs","JWT","Google OAuth","PostgreSQL","Drizzle ORM","Cloudflare","Nodemailer"],

        deployed: "Frontend on Vercel · Backend on Render",

        href: "https://v0-postvault.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/postvault",

        images: [postvault_1, postvault_2, postvault_3, postvault_4, postvault_5],
        captions: ["Landing","Main feed","Featured stories","Post detail","Sign in"],
        frameAspect: 2.2,
        imageAlt: "PostVault social publishing platform",

        accentLabel: "SOCIAL APPLICATION",

        world: {
            ground: "#fcf4ec",
            ink: "#2a1c14",
            accent: "#b4502c",
            onAccent: "#fff7ef",
            accentText: "#a3441f",
            motif: "paper",
        },
    },

    {
        number: "04",
        name: "Axion",
        category: "FITNESS / PRODUCT EXPERIENCE",
        challenge: "Making progress feel measurable.",
        teaser: {
            pitch: "a cinematic fitness experience",
            hook: "Type, imagery and motion working as one hard-hitting brand.",
        },
        year: "2025",

        tagline:
            "A cinematic fitness experience designed to make performance, coaching and transformation feel measurable.",

        description:
            "A premium fitness and coaching experience focused on personalized programming, measurable progress and high-performance visual storytelling.",

        problem:
            "Fitness products often present information as disconnected features. Axion approaches the experience as a transformation journey — connecting training, nutrition, coaching and accountability through a single visual system.",

        built: [
            "Performance-focused landing experience",
            "Personalized workout positioning",
            "Nutrition guidance and support flows",
            "1-on-1 coaching experience",
            "Fitness challenges and accountability concepts",
            "High-contrast responsive product presentation",
        ],

        engineering: [
            "Next.js provides the application structure and production-ready rendering model.",
            "Reusable components keep the marketing experience modular instead of building each section independently.",
            "Framer Motion is used to make movement part of the brand language rather than decorative animation.",
            "The interface treats typography, spacing, imagery and motion as one cohesive visual system.",
        ],

        stack: ["Next.js","React","TypeScript","Tailwind CSS","Framer Motion","Radix UI"],

        href: "https://axion-two-beige.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/Axion",

        frameAspect: 1.85,
        images: [axion_1, axion_2, axion_3, axion_4, axion_5],
        captions: ["Hero","Services","Testimonials","Pricing","Performance principles"],

        imageAlt: "Axion premium fitness experience",

        accentLabel: "PRODUCT DESIGN",

        world: {
            ground: "#060606",
            ink: "#f2f2f0",
            accent: "#dc2626",
            onAccent: "#ffffff",
            accentText: "#ff5a52",
            motif: "scan",
        },
    },

    {
        number: "05",
        name: "Movielyzer",
        category: "AI / VIDEO DISCOVERY",
        challenge: "Making AI video search click at a glance.",
        teaser: {
            pitch: "an AI video-search interface",
            hook: "Designed so the whole idea clicks within seconds.",
        },
        year: "2025",

        tagline:
            "An AI-first product interface for searching video content with speed, precision and a stronger sense of discovery.",

        description:
            "A polished frontend experience for an AI-powered video search and discovery product.",

        problem:
            "AI products can easily become technically impressive but visually difficult to understand. Movielyzer focuses on making the product proposition immediately legible through storytelling, interaction and a conversion-ready experience.",

        built: [
            "Product-led landing page and hero experience",
            "AI-first video discovery positioning",
            "Feature storytelling around search and speed",
            "Interactive how-it-works experience",
            "Pricing and conversion sections",
            "Authentication flows",
            "Responsive product experience across screen sizes",
        ],

        engineering: [
            "React and TypeScript provide the component foundation for the product experience.",
            "React Router organizes the multi-page application flow.",
            "Framer Motion drives interactive storytelling and transition design.",
            "The frontend is structured as a product surface ready to connect with a real search backend.",
        ],

        stack: ["React","TypeScript","Vite","React Router","Tailwind CSS","Framer Motion","Radix UI"],

        href: "https://movielyzer.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/movielyzer",

        frameAspect: 1.8,
        images: [movielyzer_1, movielyzer_2, movielyzer_3, movielyzer_4, movielyzer_5],
        captions: ["Search","Features","How it works","Pricing","Sign in"],

        imageAlt: "Movielyzer AI video discovery experience",

        accentLabel: "AI PRODUCT UX",

        world: {
            ground: "#0b0c05",
            ink: "#f4f4ef",
            accent: "#c8f03c",
            onAccent: "#0b0c05",
            accentText: "#c8f03c",
            motif: "wave",
        },
    },
];

/** Projects shown on the homepage (the rest live on /work). */
export const featuredProjects: Project[] = projects.slice(0, 3);
