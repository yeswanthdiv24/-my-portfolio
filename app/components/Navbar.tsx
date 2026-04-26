"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 px-6 md:px-10 py-4 flex justify-between items-center bg-black/70 backdrop-blur-md border-b border-zinc-800">
      
      <h1 className="font-bold">Yeswanth</h1>

      <div className="flex gap-8 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`transition ${
              pathname === item.path
                ? "text-white border-b border-white pb-1"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

    </nav>
  );
}