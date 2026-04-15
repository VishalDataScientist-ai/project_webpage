import React from 'react';
import CyberpunkBackground from '@/components/CyberpunkBackground';
import HeroSection from '@/components/HeroSection';
import InteractiveDemo from '@/components/InteractiveDemo';
import MLVisualization from '@/components/MLVisualization';
import BlockchainVisualizer from '@/components/BlockchainVisualizer';
import ImpactAndTechStack from '@/components/ImpactAndTechStack';

export default function Home() {
  return (
    <main className="container relative">
      <CyberpunkBackground />
      
      <HeroSection />
      
      <InteractiveDemo />
      
      <MLVisualization />
      
      <BlockchainVisualizer />
      
      <ImpactAndTechStack />
      
      <footer style={{textAlign: 'center', padding: '2rem 0', color: '#555', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '4rem'}}>
        <p>WasteLearnIQ &copy; {new Date().getFullYear()} - The Future of Smart City Waste Management</p>
      </footer>
    </main>
  );
}
