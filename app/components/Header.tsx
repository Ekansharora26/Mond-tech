"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 z-[100] w-full transition-all duration-500 ${
      isScrolled ? "bg-[#020617]/95 backdrop-blur-md border-b border-blue-500/20 py-4" : "bg-transparent py-8"
    }`}>
      {/* justify-between forces links to the far left and logo to the far right */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 md:px-12">
        
        {/* LEFT: Clean Navigation */}
        <nav className="flex items-center gap-10">
          {["HOME", "ABOUT", "SERVICES", "CONTACT"].map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-[10px] font-bold tracking-[0.2em] text-gray-400 hover:text-blue-400 transition-all duration-300"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* RIGHT: Spinning "M" Logo */}
        <Link href="/" className="group relative shrink-0">
          <div className="absolute inset-0 rounded bg-blue-500/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative h-10 w-10 rounded bg-blue-600 flex items-center justify-center font-black text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-700 group-hover:scale-110 group-hover:rotate-[360deg]">
            M
          </div>
        </Link>

      </div>
    </header>
  );
}