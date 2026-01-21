"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GlowingCube() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!meshRef.current) return;

    // 1. Constant rotation
    meshRef.current.rotation.y += 0.005;

    // 2. Mouse Tracking Math
    const targetX = -(state.mouse.y * Math.PI) / 8;
    const targetY = (state.mouse.x * Math.PI) / 8;

    // Smooth movement
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.1;
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.1;
  });

  return (
    <mesh ref={meshRef} scale={1.8}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial 
        color="#60a5fa" 
        wireframe 
        transparent 
        opacity={0.9}
        emissive="#3b82f6"
        emissiveIntensity={3}
      />
    </mesh>
  );
}

export default function Scene() {
  return (
    <div className="h-full w-full flex items-center justify-center">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={3} color="#3b82f6" />
        <GlowingCube />
      </Canvas>
    </div>
  );
}