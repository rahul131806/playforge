import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
export const metadata: Metadata = { title: "PlayForge — Discover PC Games", description: "Discover PC games, official giveaways and free-to-play titles." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><Header/>{children}<footer className="footer"><div className="brand"><span className="brand-mark">✦</span><span>PLAY<span className="accent">FORGE</span></span></div><p>Game discovery for everyone. Offers and downloads are subject to publisher terms.</p><span>© 2026 PlayForge · <a href="#about">About</a> · <a href="mailto:hello@example.com">Contact</a></span></footer></body></html>; }
