import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Global components
import Header from "./components/Header";
import JellyCursor from "./components/JellyCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MondTech - Global IT Solutions",
  description: "Scaling digital infrastructure with modern precision.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#020617] text-white overflow-x-hidden`}
      >
        {/* Cursor Effect (background layer) */}
        
        <JellyCursor />

        {/* Global Header */}
        <Header />

        {/* Page Content */}
        <main className="relative min-h-screen z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
