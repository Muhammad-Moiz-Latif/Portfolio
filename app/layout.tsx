import type { Metadata } from "next";
import type { Viewport } from "next";
import "./globals.css";
import NavBar from "./components/nav";
import { MotionProvider } from "./components/motion";
import { ptSans } from "./fonts";

export const metadata: Metadata = {
  title: "Moiz Latif — Software Engineer",
  description:
    "Software engineer building digital products from concept to production.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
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