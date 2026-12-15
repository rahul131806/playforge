import Link from "next/link";
import { Gamepad2, Search } from "lucide-react";
export default function Header() {
  return <header className="site-header"><Link href="/" className="brand"><span className="brand-mark"><Gamepad2 size={21}/></span><span>PLAY<span className="accent">FORGE</span></span></Link><nav><Link href="/#discover">Discover</Link><Link href="/#categories">Categories</Link><Link href="/about">About us</Link></nav><Link className="header-cta" href="/#discover"><Search size={16}/> Explore games</Link></header>;
}
