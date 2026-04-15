"use client";

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Sparkles, ContactShadows, RoundedBox } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import styles from './HeroSection.module.css';

function SmartBinModel() {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005;
      group.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {/* Sleek Outer Shell (White/Glassy frosted look) */}
      <RoundedBox args={[1.5, 3, 1.5]} radius={0.15} smoothness={8} position={[0, 0, 0]}>
        <meshPhysicalMaterial 
          color="#ffffff" 
          metalness={0.1} 
          roughness={0.1} 
          transmission={0.6}
          thickness={1.5}
          clearcoat={1}
        />
      </RoundedBox>

      {/* Futuristic Inner Core */}
      <RoundedBox args={[1.3, 2.8, 1.3]} radius={0.1} smoothness={8} position={[0, 0, 0]}>
        <meshStandardMaterial color="#0A0A10" metalness={1} roughness={0.2} />
      </RoundedBox>

      {/* Top Bezel / Lid Frame (Glossy Black) */}
      <RoundedBox args={[1.52, 0.2, 1.52]} radius={0.1} smoothness={8} position={[0, 1.45, 0]}>
        <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
      </RoundedBox>

      {/* Insert Hole (The actual hopper) */}
      <mesh position={[0, 1.56, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.1, 1.1]} />
        <meshBasicMaterial color="#000" />
      </mesh>

      {/* Holographic Glowing Rings floating around outside */}
      <mesh position={[0, 1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.03, 32, 100]} />
        <meshStandardMaterial color="#00FF66" emissive="#00FF66" emissiveIntensity={3} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.03, 32, 100]} />
        <meshStandardMaterial color="#9D00FF" emissive="#9D00FF" emissiveIntensity={3} toneMapped={false} />
      </mesh>
      <mesh position={[0, -1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.03, 32, 100]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={3} toneMapped={false} />
      </mesh>

      {/* Front Display Screen */}
      <mesh position={[0, 0.5, 0.76]}>
        <planeGeometry args={[0.8, 1.2]} />
        <meshPhysicalMaterial color="#000" metalness={0.9} roughness={0.1} clearcoat={1} />
      </mesh>

      {/* Glowing Screen Content */}
      <mesh position={[0, 0.8, 0.765]}>
        <planeGeometry args={[0.6, 0.05]} />
        <meshBasicMaterial color="#00F0FF" />
      </mesh>
      <mesh position={[0, 0.5, 0.765]}>
        <planeGeometry args={[0.7, 0.05]} />
        <meshBasicMaterial color="#9D00FF" />
      </mesh>
      <mesh position={[0, 0.2, 0.765]}>
        <planeGeometry args={[0.5, 0.05]} />
        <meshBasicMaterial color="#00FF66" />
      </mesh>

      {/* Side LED Status Bars */}
      <mesh position={[-0.76, 0.2, 0]}>
         <boxGeometry args={[0.02, 1.8, 0.05]} />
         <meshStandardMaterial color="#00FF66" emissive="#00FF66" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh position={[0.76, 0.2, 0]}>
         <boxGeometry args={[0.02, 1.8, 0.05]} />
         <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      
      {/* Front Sensor Array */}
      <mesh position={[0, 1.25, 0.755]}>
         <circleGeometry args={[0.08, 32]} />
         <meshStandardMaterial color="#222" metalness={1} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.25, 0.76]}>
         <circleGeometry args={[0.03, 32]} />
         <meshStandardMaterial color="#9D00FF" emissive="#9D00FF" emissiveIntensity={2} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function HeroSection() {
  return (
    <section className={`section ${styles.heroContainer}`}>
      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className={styles.badge}>v2.0 Smart Edition</div>
          <h1 className={styles.title}>
            Waste<span className="glow-text-blue">Learn</span>IQ
          </h1>
          <h2 className={styles.subtitle}>
            Self-Learning Solid Waste Composition Analyzer
          </h2>
          <p className={styles.description}>
            Experience real-time intelligence using Machine Learning and secure, 
            transparent logging using Blockchain. A next-gen smart city control system.
          </p>
          
          <div className={styles.actions}>
            <button className="btn-primary" onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}>
              Initialize System
            </button>
          </div>
        </motion.div>
      </div>
      
      <div className={styles.canvasContainer}>
        <Canvas camera={{ position: [0, 2, 7], fov: 45 }}>
          <Environment preset="city" />
          <ambientLight intensity={1.5} />
          <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={2} castShadow />
          <pointLight position={[-8, 2, 8]} color="#00F0FF" intensity={30} distance={25} decay={2} />
          <pointLight position={[8, 2, 8]} color="#00FF66" intensity={30} distance={25} decay={2} />
          <pointLight position={[0, 6, -8]} color="#9D00FF" intensity={30} distance={25} decay={2} />
          
          <Float speed={2} rotationIntensity={0.6} floatIntensity={0.6}>
            <SmartBinModel />
          </Float>
          
          {/* Cyberpunk Particles */}
          <Sparkles count={150} scale={6} size={3} color="#00FF66" speed={0.4} opacity={0.6} />
          
          <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={12} blur={3} far={4} />
          <OrbitControls enableZoom={false} autoRotate={false} />
        </Canvas>
      </div>
    </section>
  );
}
