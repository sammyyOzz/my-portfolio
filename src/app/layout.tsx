import type { Metadata, Viewport } from "next";
import { ColorModeScript } from "@chakra-ui/react";
import "./globals.css";
import Providers from "./providers";
import { inter, jetbrainsMono } from "./fonts";
import { theme } from "@/theme";
import { profile } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const description = `${profile.title}. ${profile.tagline}`;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: `${profile.name} | ${profile.title}`,
  description,
  keywords: [
    "AI Engineer",
    "Full-Stack Engineer",
    "LLM",
    "RAG",
    "LangChain",
    "LangGraph",
    "Azure OpenAI",
    "React",
    "Next.js",
    "TypeScript",
    profile.name,
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "profile",
    title: `${profile.name} | ${profile.title}`,
    description,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.title}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#07070d" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  ...(siteUrl ? { url: siteUrl } : {}),
  sameAs: Object.values(profile.socials),
  knowsAbout: ["Large Language Models", "Retrieval-Augmented Generation", "AI Agents", "React", "Next.js", "Node.js", "Python"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Applies the saved color mode before first paint, so there is no flash. */}
        <ColorModeScript initialColorMode={theme.config.initialColorMode} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
