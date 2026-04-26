"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = (href: string, label: string) => (
    <Link href={href} className="relative group">
      <span
        className={`transition ${
          pathname === href ? "text-white" : "text-gray-400"
        } group-hover:scale-110 inline-block`}
      >
        {label}
      </span>
      {pathname === href && (
        <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-white" />
      )}
    </Link>
  );

  return (
    <nav
      className={`fixed top-0 w-full z-50 px-6 md:px-10 py-4 flex justify-between items-center transition ${
        scrolled
          ? "bg-black/70 backdrop-blur-md border-b border-zinc-800"
          : "bg-transparent"
      }`}
    >
      <h1 className="font-bold">Yeswanth</h1>

      <div className="hidden md:flex gap-8 text-sm">
        {link("/", "Home")}
        {link("/about", "About")}
        {link("/projects", "Projects")}
      </div>

      <button
        className="md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {menuOpen && (
        <div className="absolute top-16 right-6 bg-black border border-zinc-800 rounded-lg p-4 flex flex-col gap-4 md:hidden">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link href="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
        </div>
      )}
    </nav>
  );
}