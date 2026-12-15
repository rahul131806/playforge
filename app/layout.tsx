import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
export const metadata: Metadata = { title: "PlayForge — Discover PC Games", description: "Explore a curated catalogue of PC games, browse genres and find clear game information." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><Header/>{children}<footer className="footer"><div className="brand"><span className="brand-mark">✦</span><span>PLAY<span className="accent">FORGE</span></span></div><p>Discover your next game. Clear information, easier discovery.</p><span>© 2026 PlayForge · <a href="/about">About us</a> · <a href="/#discover">Game library</a></span></footer></body></html>; }
