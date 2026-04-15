"use client";

import React from 'react';
import { motion } from 'framer-motion';
import styles from './ImpactAndTechStack.module.css';
import { Leaf, Droplets, Zap, ShieldCheck, Database, Cpu, Network } from 'lucide-react';

export default function ImpactAndTechStack() {
  return (
    <section className={`section ${styles.impactContainer}`}>
      
      <div className={styles.impactHeader}>
        <h2 className="glow-text-green">Environmental Impact</h2>
        <p>Designing the infrastructure for tomorrow&apos;s sustainable smart cities.</p>
      </div>

      <div className={styles.impactCards}>
        <motion.div className="glass-panel" whileHover={{y: -10}} style={{padding: '2rem'}}>
          <Leaf size={48} color="#00FF66" className={styles.icon} />
          <h3>Zero Landfill Initative</h3>
          <p>By automating the sorting process at the source, cross-contamination is eliminated, pushing recycling efficiency towards 99%.</p>
        </motion.div>
        
        <motion.div className="glass-panel" whileHover={{y: -10}} style={{padding: '2rem'}}>
          <Zap size={48} color="#00F0FF" className={styles.icon} />
          <h3>Optimized Energy</h3>
          <p>Low-power IoT networks report fill-levels and diagnostics in real-time, drastically reducing unnecessary collection routes.</p>
        </motion.div>
        
        <motion.div className="glass-panel" whileHover={{y: -10}} style={{padding: '2rem'}}>
          <Droplets size={48} color="#9D00FF" className={styles.icon} />
          <h3>Toxin Prevention</h3>
          <p>Instant identification of hazardous materials before they enter the processing stream prevents large-scale batch contamination.</p>
        </motion.div>
      </div>

      <div className={styles.techStackSection}>
        <div className={styles.systemDashboard}>
          <div className={styles.dashHeader}>
            <div className={styles.dotRed}></div>
            <div className={styles.dotYellow}></div>
            <div className={styles.dotGreen}></div>
            <span>System Architecture Overview</span>
          </div>
          
          <div className={styles.dashBody}>
            <div className={styles.techItem}>
              <Cpu size={32} color="#00F0FF" />
              <div>
                <h4>Hardware Level (IoT)</h4>
                <p>ESP32 Microcontrollers, Inductive & Capacitive Sensors</p>
              </div>
            </div>
            <div className={styles.techItem}>
              <Network size={32} color="#00FF66" />
              <div>
                <h4>Intelligence Level (AI)</h4>
                <p>Python, Scikit-learn Random Forest Classifier, Edge Computing</p>
              </div>
            </div>
            <div className={styles.techItem}>
              <Database size={32} color="#9D00FF" />
              <div>
                <h4>Security Level (Blockchain)</h4>
                <p>Ethereum Virtual Machine, Smart Contracts, Distributed Ledger Node</p>
              </div>
            </div>
            <div className={styles.techItem}>
              <ShieldCheck size={32} color="#FFF" />
              <div>
                <h4>Interface Level (Web)</h4>
                <p>Next.js, React Three Fiber, Framer Motion</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
