import type { Metadata } from "next";
import Hero from "@/app/components/hero";
import { archivo } from "@/app/fonts";
import About from "./components/about";
import Work from "./components/featured-work";
import Capabilities from "./components/capabilities";
import Experience from "./components/experience";
import Contact from "./components/contact";
import { PROFILES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Software Engineer",
  description: SITE_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  sameAs: Object.values(PROFILES),
};

export default function Home() {
  return (
    <main
      className={`flex min-h-dvh flex-col overflow-x-hidden bg-paper text-ink ${archivo.className}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\u003c"),
        }}
      />
      <Hero />
      <About />
      <Capabilities />
      <Work />
      <Experience />
      <Contact />
    </main>
  );
}
