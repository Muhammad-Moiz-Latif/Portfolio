import localFont from "next/font/local";

// Self-hosted (latin subset) so dev, build and deploy never depend on Google Fonts responses.

export const ptSans = localFont({
    src: [
        { path: "./fonts-files/ptsans-normal-400.woff2", weight: "400", style: "normal" },
        { path: "./fonts-files/ptsans-normal-700.woff2", weight: "700", style: "normal" },
    ],
    display: "swap",
});

export const oswald = localFont({
    src: "./fonts-files/oswald-variable.woff2",
    weight: "200 700",
    display: "swap",
});

export const archivo = localFont({
    src: "./fonts-files/archivo-variable.woff2",
    weight: "100 900",
    display: "swap",
});

export const serif = localFont({
    src: [
        { path: "./fonts-files/instrumentserif-normal-400.woff2", weight: "400", style: "normal" },
        { path: "./fonts-files/instrumentserif-italic-400.woff2", weight: "400", style: "italic" },
    ],
    display: "swap",
});

export const mono = localFont({
    src: "./fonts-files/jetbrainsmono-normal-400.woff2",
    weight: "400",
    display: "swap",
});
