import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Context Engine — Persistent Agent Memory | AgentCore by IDC",
  description:
    "Context Engine gives autonomous agents cross-session, cross-platform memory. The intelligent memory backbone that lets agents remember, learn, and evolve — built by Island Development Crew.",
  keywords: [
    "agent memory",
    "persistent memory",
    "autonomous agents",
    "cross-session memory",
    "AgentCore",
    "Island Development Crew",
    "AI infrastructure",
    "agent infrastructure",
  ],
  authors: [{ name: "Island Development Crew LLC" }],
  creator: "Island Development Crew LLC",
  publisher: "Island Development Crew LLC",
  openGraph: {
    title: "Context Engine — Persistent Agent Memory",
    description:
      "The memory backbone that lets agents remember, learn, and evolve. Part of the AgentCore suite by Island Development Crew.",
    url: "https://contextengine.idc.dev",
    siteName: "Context Engine",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Context Engine — Persistent Agent Memory | AgentCore",
    description:
      "Cross-session, cross-platform continuity for autonomous agents. Built by Island Development Crew.",
    creator: "@islanddevcrew",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
