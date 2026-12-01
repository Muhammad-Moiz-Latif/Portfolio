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

// NB: next/font/local names the CSS family after the variable. A variable called `serif` would be
// the CSS generic keyword and never match its @font-face, so these keep unique names.
const instrumentSerif = localFont({
    src: [
        { path: "./fonts-files/instrumentserif-normal-400.woff2", weight: "400", style: "normal" },
        { path: "./fonts-files/instrumentserif-italic-400.woff2", weight: "400", style: "italic" },
    ],
    display: "swap",
});

const jetbrainsMono = localFont({
    src: "./fonts-files/jetbrainsmono-normal-400.woff2",
    weight: "400",
    display: "swap",
});

export const serif = instrumentSerif;
export const mono = jetbrainsMono;
