/**
 * Canonical site origin. Set NEXT_PUBLIC_SITE_URL to pin it; on Vercel it falls
 * back to the production domain Vercel injects at build time.
 */
export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Moiz Latif";
export const SITE_DESCRIPTION =
    "Software engineer building digital products from concept to production.";

export const PROFILES = {
    github: "https://github.com/Muhammad-Moiz-Latif",
    linkedin: "https://www.linkedin.com/in/moiz-latif-872414253/",
    x: "https://x.com/tusapyo",
    instagram: "https://www.instagram.com/moizlatiff/",
};
