"use client";
import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

export default function Intro({ onComplete }: { onComplete: () => void }) {
  const [text, setText] = useState("M");
  const [phase, setPhase] = useState('typing'); // typing, rope, pulling, blast
  const ropeY = useMotionValue(0);
  const opacity = useTransform(ropeY, [0, 150], [1, 0]);

  // 1. Typing Animation
  useEffect(() => {
    const fullText = "MONDTECH";
    let i = 1;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) {
        clearInterval(interval);
        setTimeout(() => setPhase('rope'), 500);
      }
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const handleDragEnd = () => {
    if (ropeY.get() > 100) {
      setPhase('blast');
      setTimeout(onComplete, 1000); // Transition to main page
    }
  };

  return (
    <div className={`fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#020209] transition-all duration-1000 ${phase === 'blast' ? 'blur-3xl scale-150 opacity-0' : ''}`}>
      
      {/* The Text Animation */}
      <h1 className="text-white text-7xl font-bold tracking-tighter mb-20">
        {text}<span className="animate-pulse">|</span>
      </h1>

      {/* The Interactive Rope */}
      {phase !== 'typing' && (
        <div className="relative flex flex-col items-center">
          {/* Rope Line */}
          <motion.div 
            style={{ height: 300, y: ropeY }}
            className="w-[2px] bg-gradient-to-b from-transparent via-blue-500 to-white origin-top"
          />
          
          {/* Pull Handle */}
          <motion.div
            drag="y"
            dragConstraints={{ top: 0, bottom: 200 }}
            style={{ y: ropeY }}
            onDragEnd={handleDragEnd}
            className="w-12 h-12 rounded-full border-2 border-white bg-blue-600 cursor-grab active:cursor-grabbing flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.8)]"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-ping" />
          </motion.div>
          
          <p className="text-blue-400 mt-4 text-xs tracking-widest uppercase animate-bounce">Pull to Start</p>
        </div>
      )}

      {/* Light Blast Effect */}
      {phase === 'blast' && (
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 20, opacity: 1 }}
          className="absolute inset-0 bg-white rounded-full pointer-events-none"
        />
      )}
    </div>
  );
}