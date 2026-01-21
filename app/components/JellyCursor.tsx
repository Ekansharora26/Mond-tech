"use client";

import React, { useEffect, useRef } from 'react';

export default function JellyCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // We use two points for a "lagging" glow effect
  const pos = useRef({ x: 0, y: 0 });
  const delayedPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    handleResize();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth easing for the glow movement
      delayedPos.current.x += (pos.current.x - delayedPos.current.x) * 0.15;
      delayedPos.current.y += (pos.current.y - delayedPos.current.y) * 0.15;

      // 1. Create the Liquid Glow Gradient
      const radius = 150;
      const gradient = ctx.createRadialGradient(
        delayedPos.current.x, 
        delayedPos.current.y, 
        0, 
        delayedPos.current.x, 
        delayedPos.current.y, 
        radius
      );

      // We use the MondTech blue with a soft falloff
      gradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)'); // Inner blue
      gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.1)'); // Fading
      gradient.addColorStop(1, 'rgba(59, 130, 246, 0)'); // Invisible edge

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 2. Add a tiny "Refractive" center dot (like water catching light)
      ctx.beginPath();
      ctx.arc(delayedPos.current.x, delayedPos.current.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.fill();

      requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999] mix-blend-screen"
    />
  );
}