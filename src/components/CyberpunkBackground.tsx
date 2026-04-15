"use client";

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

function MovingTerrain() {
  const gridRef = useRef<THREE.GridHelper>(null);
  
  useFrame((state, delta) => {
    if (gridRef.current) {
      // Speed of movement
      const speed = 5;
      gridRef.current.position.z += speed * delta;
      
      // Infinite loop logic:
      // The grid is 100 units wide, with 50 divisions. So each cell is 100/50 = 2 units.
      // We reset when it moves by 2 units to keep the illusion seamless.
      if (gridRef.current.position.z > 2) {
         gridRef.current.position.z %= 2;
      }
    }
  });

  return (
    <group>
      {/* 
        GridHelper args: [size, divisions, colorCenterLine, colorGrid]
        We use an electric blue and purple aesthetic.
      */}
      <gridHelper 
        ref={gridRef}
        args={[100, 50, '#9D00FF', '#00F0FF']} 
        position={[0, -2, 0]} 
      />
      
      {/* Some glowing side accents scrolling as well to simulate buildings/structures */}
      <mesh position={[-6, -1, -10]}>
         <boxGeometry args={[1, 5, 20]} />
         <meshBasicMaterial color="#000" wireframe />
      </mesh>
    </group>
  );
}

export default function CyberpunkBackground() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -10, background: 'linear-gradient(to bottom, #010103 0%, #0a0512 100%)', pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 1, 10], fov: 60 }}>
        {/* Strong foreground fog to blend the horizon naturally into the dark background */}
        <fog attach="fog" args={['#0a0512', 5, 25]} />
        
        <MovingTerrain />
        
        {/* Starry data-particle atmosphere */}
        <Stars radius={100} depth={50} count={2000} factor={3} saturation={1} fade speed={2} />
      </Canvas>
    </div>
  );
}
