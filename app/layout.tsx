import type { Metadata } from "next";
import type { Viewport } from "next";
import "./globals.css";
import NavBar from "./components/nav";
import { MotionProvider } from "./components/motion";
import { ptSans } from "./fonts";
import { PROFILES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Moiz Latif — Software Engineer",
    template: "%s — Moiz Latif",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: PROFILES.github }],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: "Moiz Latif — Software Engineer",
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moiz Latif — Software Engineer",
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11110F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ptSans.className} h-full`}
      data-scroll-behavior="smooth"
    >
      <body
        id="top"
        className="min-h-dvh overflow-x-hidden bg-paper text-ink antialiased"
        suppressHydrationWarning
      >
        <MotionProvider>
          <NavBar />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}