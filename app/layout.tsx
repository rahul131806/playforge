import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Link from "next/link";

const siteDescription = "Explore a curated catalogue of PC games, browse genres and find clear game information and official store links.";

export const metadata: Metadata = {
  title: { default: "PlayForge — Discover PC Games", template: "%s | PlayForge" },
  description: siteDescription,
  applicationName: "PlayForge",
  keywords: ["PC games", "game discovery", "game catalogue", "official game stores"],
  openGraph: {
    title: "PlayForge — Discover PC Games",
    description: siteDescription,
    type: "website",
    siteName: "PlayForge",
  },
  twitter: {
    card: "summary_large_image",
    title: "PlayForge — Discover PC Games",
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <footer className="footer">
          <div className="brand"><span className="brand-mark">✦</span><span>PLAY<span className="accent">FORGE</span></span></div>
          <p>Discover your next game. Clear information, easier discovery.</p>
          <span>© {new Date().getFullYear()} PlayForge · <Link href="/about">About us</Link> · <Link href="/#discover">Game library</Link></span>
        </footer>
      </body>
    </html>
  );
}
