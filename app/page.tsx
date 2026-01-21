import HeroSection from "./components/sections/HeroSection";

/**
 * Sir Ekansh, this page is now clean. 
 * The Header and JellyCursor are handled by layout.tsx 
 * so they stay visible even when you scroll.
 */
export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#020617]">
      {/* HeroSection contains your spinning wireframe cube 
          and the main "MONDTECH" title.
      */}
      <HeroSection />

      {/* You can add more sections here later, like:
          <AboutSection />
          <ServicesSection /> 
      */}
    </main>
  );
  
}
