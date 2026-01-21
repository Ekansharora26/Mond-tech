"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Scene from "../canvas/Scene";

export default function HeroSection() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 1. DYNAMIC HEADER */}
      <header className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        isScrolled 
          ? "bg-[#020617]/80 backdrop-blur-lg border-b border-blue-500/20 py-4 shadow-xl" 
          : "bg-transparent py-8 border-b border-transparent"
      }`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 md:px-12">
          <nav className="hidden md:flex items-center gap-10">
            {["HOME", "ABOUT", "SERVICES", "CONTACT"].map((item) => (
              <Link key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-bold tracking-[0.2em] text-gray-400 hover:text-blue-400 transition-colors">
                {item}
              </Link>
            ))}
          </nav>
          <Link href="/" className="flex items-center gap-3 group">
            <span className="text-xl font-black tracking-[0.3em] text-white">MOND<span className="text-blue-500">TECH</span></span>
            <div className="h-10 w-10 rounded bg-blue-600 flex items-center justify-center font-black text-white shadow-lg shadow-blue-500/50">M</div>
          </Link>
        </div>
      </header>

      {/* 2. PREMIUM HERO SECTION */}
      <section className="relative flex min-h-screen w-full items-center bg-[#020617] overflow-hidden">
        {/* Deep Blue Background Accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-blue-600/10 blur-[150px]" />
          <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-900/20 blur-[120px]" />
        </div>

        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8 px-8 md:px-12 z-10 pt-20">
          {/* Left: Content */}
          <div className="flex flex-col items-start text-left order-2 md:order-1">
            <h1 className="text-7xl font-extrabold tracking-tighter text-white lg:text-8xl drop-shadow-2xl">
              MOND<span className="text-blue-500">TECH</span>
            </h1>
            <h2 className="mt-4 text-2xl font-bold text-blue-200/60 tracking-widest uppercase">
              End-to-End IT Solutions
            </h2>
            <p className="mt-6 max-w-lg text-lg text-blue-100/40 leading-relaxed font-light">
              Scaling digital infrastructure with modern precision. 
              Future-proof your business with our robust technological architecture.
            </p>
            <div className="mt-10">
              <button className="px-12 py-5 font-bold text-white bg-blue-600 rounded hover:bg-blue-500 transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:scale-105 active:scale-95 uppercase tracking-widest text-xs">
                Explore Services
              </button>
            </div>
          </div>

          {/* Right: Smaller Centered Cube */}
          <div className="relative h-[400px] w-full md:h-[600px] flex items-center justify-center order-1 md:order-2">
            <Scene />
          </div>
        </div>
      </section>
    </>
  );
}