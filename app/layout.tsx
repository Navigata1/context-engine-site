import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Context Engine — Parked, On Purpose",
  description: "The AgentPact memory layer sits at an honest decision gate. Real memory work ships in the NeuralForge governance repos.",
  metadataBase: new URL("https://context-engine-site.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
