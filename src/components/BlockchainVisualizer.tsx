"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Visualizers.module.css';

const blocks = [
  { id: 1, hash: '0x3a...91f', type: 'Plastic', conf: '98.2%', time: '10:42:01' },
  { id: 2, hash: '0x8f...21c', type: 'Organic', conf: '95.1%', time: '10:45:12' },
  { id: 3, hash: '0x1b...e4a', type: 'Metal', conf: '99.9%', time: '10:48:33' },
];

export default function BlockchainVisualizer() {
  const [activeBlock, setActiveBlock] = useState<number | null>(null);

  return (
    <section className={`section ${styles.visContainer}`} style={{flexDirection: 'row-reverse'}}>
      <motion.div 
        className={`${styles.textContent} ${styles.reverse}`}
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2>Immutable Ledger Log</h2>
        <p>Every analysis and sorting action is securely hashed and logged onto the blockchain. This ensures complete transparency for smart city audits and environmental compliance reporting.</p>
        
        <AnimatePresence mode="wait">
          {activeBlock ? (
             <motion.div 
               key="details"
               initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}}
               style={{padding: '1.5rem', background: 'rgba(157, 0, 255, 0.1)', borderRadius: '12px', border: '1px solid #9D00FF'}}
             >
               <h4 style={{marginBottom: '1rem', color: '#FFF'}}>Block Details: {blocks.find(b => b.id === activeBlock)?.hash}</h4>
               <p style={{margin: '0.5rem 0', color: '#CCC'}}><strong>Waste Detected:</strong> {blocks.find(b => b.id === activeBlock)?.type}</p>
               <p style={{margin: '0.5rem 0', color: '#CCC'}}><strong>AI Confidence:</strong> {blocks.find(b => b.id === activeBlock)?.conf}</p>
               <p style={{margin: '0.5rem 0', color: '#CCC'}}><strong>Timestamp:</strong> {blocks.find(b => b.id === activeBlock)?.time}</p>
             </motion.div>
          ) : (
            <motion.div key="prompt" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
              <p style={{fontStyle: 'italic', color: '#888'}}>Click a block to view secure verification details.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      
      <div className={styles.canvasWrapperBox}>
        <div className={styles.chainWrapper}>
          {blocks.map((block, i) => (
            <React.Fragment key={block.id}>
              <motion.div 
                className={`${styles.blockNode} ${activeBlock === block.id ? styles.active : ''}`}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveBlock(block.id)}
              >
                <div className={styles.blockHeader}>Block #{block.id}</div>
                <div className={styles.blockBody}>
                  <div>Hash: {block.hash}</div>
                </div>
              </motion.div>
              {i < blocks.length - 1 && <div className={styles.chainLink}></div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
