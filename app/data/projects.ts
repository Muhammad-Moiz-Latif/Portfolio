import type { StaticImageData } from "next/image";

import devflow_thumbnail from "@/app/assets/devflow-05.webp";
import devflow_01 from "@/app/assets/devflow-04.webp";
import devflow_02 from "@/app/assets/devflow-02.webp";
import devflow_03 from "@/app/assets/devflow-03.webp";
import devflow_04 from "@/app/assets/devflow-01.webp";
import gizmo_thumbnail from "@/app/assets/gizmo-01.webp";
import gizmo_01 from "@/app/assets/gizmo-04.webp";
import gizmo_02 from "@/app/assets/gizmo-02.webp";
import gizmo_03 from "@/app/assets/gizmo-03.webp";
import gizmo_04 from "@/app/assets/gizmo-05.webp";
import postvault_thumbnail from "@/app/assets/postvault-01.webp";
import postvault_01 from "@/app/assets/postvault-03.webp";
import postvault_02 from "@/app/assets/postvault-04.webp";
import postvault_03 from "@/app/assets/postvault-05.webp";
import postvault_04 from "@/app/assets/postvault-02.webp";
import axion_thumbnail from "@/app/assets/axion-01.webp";
import axion_01 from "@/app/assets/axion-02.webp";
import axion_02 from "@/app/assets/axion-03.webp";
import axion_03 from "@/app/assets/axion-04.webp";
import movielyzer_thumbnail from "@/app/assets/movielyzer_01.webp";
import movielyzer_01 from "@/app/assets/movielyzer_02.webp";
import movielyzer_02 from "@/app/assets/movielyzer_03.webp";
import movielyzer_03 from "@/app/assets/movielyzer_04.webp";

/** Shorter copy used by the homepage "Selected work" section. */
export type FeaturedOverride = {
    category: string;
    description: string;
    stack: string[];
    imageAlt: string;
    href?: string;
};

export type Project = {
    number: string;
    name: string;
    category: string;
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
    imageAlt: string;
    accentLabel: string;
    /** Present on the projects shown on the homepage. */
    featured?: FeaturedOverride;
};

export const projects: Project[] = [
    {
        number: "01",
        name: "DevFlow",
        category: "REAL-TIME COLLABORATION",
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

        stack: [
            "React",
            "TypeScript",
            "React Query",
            "React Router",
            "Zustand",
            "Socket.io",
            "Redis",
            "BullMQ",
            "PostgreSQL",
            "Drizzle ORM",
            "Docker",
        ],

        deployed: "Frontend on Vercel · Backend on Render",

        href: "https://dev-flow-brown.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/DevFlow",

        images: [devflow_thumbnail, devflow_01, devflow_02, devflow_03, devflow_04],
        imageAlt: "DevFlow real-time project management workspace",

        accentLabel: "REAL-TIME SYSTEM",

        featured: {
            category: "Collaborative Project Management",
            description:
                "A real-time workspace for teams to plan, organize, and move work forward together.",
            stack: [
                "React",
                "TypeScript",
                "Redux Toolkit",
                "Zustand",
                "Tailwind CSS",
                "React Query",
                "WebSockets",
                "Redis",
                "PostgreSQL",
                "Drizzle ORM",
                "Docker",
                "BullMQ",
                "Resend",
                "Cloudflare",
            ],
            imageAlt: "DevFlow sprint board with tasks across workspace columns",
        },
    },

    {
        number: "02",
        name: "Gizmo",
        category: "COMMERCE PLATFORM",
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

        stack: [
            "React",
            "Redux Toolkit",
            "Vite",
            "JWT",
            "PostgreSQL",
            "Prisma",
            "Stripe",
            "Cloudinary",
        ],

        deployed: "Frontend on Vercel · Backend on Railway",

        href: "https://gizmo-jb17.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/Gizmo",

        images: [gizmo_thumbnail, gizmo_01, gizmo_02, gizmo_03, gizmo_04],
        imageAlt: "Gizmo technology marketplace storefront",

        accentLabel: "FULL-STACK COMMERCE",

        featured: {
            category: "Commerce",
            description:
                "A full-stack commerce experience with payments, authentication, media, and administration built around it.",
            stack: [
                "React",
                "Redux Toolkit",
                "JWT",
                "REST APIs",
                "PostgreSQL",
                "Prisma",
                "Stripe",
                "Cloudinary",
            ],
            imageAlt: "Gizmo storefront showing the product catalog",
        },
    },

    {
        number: "03",
        name: "PostVault",
        category: "SOCIAL PUBLISHING",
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

        stack: [
            "React",
            "TypeScript",
            "React Query",
            "React Router",
            "Redux Toolkit",
            "PostgreSQL",
            "Drizzle ORM",
            "JWT",
            "Cloudflare",
        ],

        deployed: "Frontend on Vercel · Backend on Render",

        href: "https://v0-postvault.vercel.app/auth",
        github: "https://github.com/Muhammad-Moiz-Latif/postvault",

        images: [
            postvault_thumbnail,
            postvault_01,
            postvault_02,
            postvault_03,
            postvault_04
        ],
        imageAlt: "PostVault social publishing platform",

        accentLabel: "SOCIAL APPLICATION",

        featured: {
            category: "Publishing / Community",
            description:
                "A publishing platform built around writing, discovery, interaction, and the systems that support them.",
            stack: [
                "React",
                "TypeScript",
                "Redux Toolkit",
                "Tailwind CSS",
                "REST APIs",
                "PostgreSQL",
                "Cloudflare",
                "Nodemailer",
                "Prisma",
            ],
            // Homepage links to the site root; the /work page deep-links to /auth.
            href: "https://v0-postvault.vercel.app",
            imageAlt: "PostVault article page in the publishing platform",
        },
    },

    {
        number: "04",
        name: "Axion",
        category: "FITNESS / PRODUCT EXPERIENCE",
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

        stack: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Radix UI",
        ],

        href: "https://axion-two-beige.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/Axion",

        images: [axion_thumbnail, axion_01, axion_02, axion_03],

        imageAlt: "Axion premium fitness experience",

        accentLabel: "PRODUCT DESIGN",
    },

    {
        number: "05",
        name: "Movielyzer",
        category: "AI / VIDEO DISCOVERY",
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

        stack: [
            "React",
            "TypeScript",
            "Vite",
            "React Router",
            "Tailwind CSS",
            "Framer Motion",
            "Radix UI",
        ],

        href: "https://movielyzer.vercel.app",
        github: "https://github.com/Muhammad-Moiz-Latif/movielyzer",

        images: [movielyzer_thumbnail, movielyzer_01, movielyzer_02, movielyzer_03],

        imageAlt: "Movielyzer AI video discovery experience",

        accentLabel: "AI PRODUCT UX",
    },
];

/** Projects shown on the homepage, with their shorter copy applied. */
export const featuredProjects: Project[] = projects.flatMap((project) =>
    project.featured ? [{ ...project, ...project.featured }] : [],
);
