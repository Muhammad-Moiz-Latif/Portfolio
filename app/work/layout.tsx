import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Work",
    description:
        "Selected work by Moiz Latif — full-stack systems, real-time applications, commerce platforms and product experiences.",
    alternates: { canonical: "/work" },
    openGraph: { url: "/work", title: "Work — Moiz Latif" },
};

export default function WorkLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return children;
}
