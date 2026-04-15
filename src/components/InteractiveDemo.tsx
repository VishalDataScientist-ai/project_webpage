"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanLine, Box, Cpu, Share2, Layers, Shuffle } from 'lucide-react';
import styles from './InteractiveDemo.module.css';

const steps = [
  { id: 1, label: "Insert Waste" },
  { id: 2, label: "Sensor Analysis" },
  { id: 3, label: "ML Decision" },
  { id: 4, label: "Smart Sorting" },
  { id: 5, label: "Blockchain Log" }
];

type WasteType = 'Plastic' | 'Organic' | 'Metal';

const wasteDictionary: Record<WasteType, string[]> = {
  Plastic: ['Water Bottle', 'Plastic Bag', 'Food Wrapper', 'Yogurt Cup', 'Shampoo Bottle'],
  Organic: ['Apple Core', 'Banana Peel', 'Leftover Pizza', 'Fallen Leaves', 'Coffee Grounds'],
  Metal: ['Soda Can', 'Tin Foil', 'Rusted Pipe', 'Copper Wire', 'Steel Bolt']
};

export default function InteractiveDemo() {
  const [activeStep, setActiveStep] = useState(1);
  const [selectedWaste, setSelectedWaste] = useState<WasteType | null>(null);
  const [itemName, setItemName] = useState<string>('');
  const [sensorData, setSensorData] = useState({ r: 0, g: 0, b: 0, moisture: 0, ir: false, inductive: false });
  const [prediction, setPrediction] = useState<{type: WasteType, conf: number} | null>(null);

  // Simulate sensor data varying based on selected waste
  useEffect(() => {
    if (activeStep === 2 && selectedWaste) {
      const interval = setInterval(() => {
        if (selectedWaste === 'Plastic') {
          setSensorData({
            r: 200 + Math.floor(Math.random() * 55),
            g: 200 + Math.floor(Math.random() * 55),
            b: 255, 
            moisture: Math.floor(Math.random() * 5), 
            ir: true, 
            inductive: false 
          });
        } else if (selectedWaste === 'Organic') {
          setSensorData({
            r: 100 + Math.floor(Math.random() * 50),
            g: 150 + Math.floor(Math.random() * 50),
            b: 50, 
            moisture: 70 + Math.floor(Math.random() * 25), 
            ir: false, 
            inductive: false 
          });
        } else if (selectedWaste === 'Metal') {
          setSensorData({
            r: 180 + Math.floor(Math.random() * 40),
            g: 180 + Math.floor(Math.random() * 40),
            b: 190 + Math.floor(Math.random() * 40), 
            moisture: Math.floor(Math.random() * 2), 
            ir: true, 
            inductive: true 
          });
        }
      }, 150);
      
      const timeout = setTimeout(() => {
        clearInterval(interval);
        setActiveStep(3);
      }, 3000);
      
      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [activeStep, selectedWaste]);

  useEffect(() => {
    if (activeStep === 3 && selectedWaste) {
      setTimeout(() => {
        setPrediction({ type: selectedWaste, conf: 92 + Math.random() * 7 });
        setTimeout(() => setActiveStep(4), 2500);
      }, 1500);
    } else if (activeStep === 4) {
      setTimeout(() => setActiveStep(5), 3000);
    } else if (activeStep === 5) {
      // Done state
    }
  }, [activeStep, selectedWaste]);

  const handleRandomStart = () => {
    const types: WasteType[] = ['Plastic', 'Organic', 'Metal'];
    const selected = types[Math.floor(Math.random() * types.length)];
    const specificItems = wasteDictionary[selected];
    const specificItem = specificItems[Math.floor(Math.random() * specificItems.length)];
    
    setSelectedWaste(selected);
    setItemName(specificItem);
    setPrediction(null);
    setActiveStep(2);
  }

  // Calculate target X position for sorting animation
  const getTargetX = () => {
    if (prediction?.type === 'Organic') return -140;
    if (prediction?.type === 'Metal') return 140;
    return 0; // Plastic is in the middle
  }

  return (
    <section className={`section ${styles.demoContainer}`}>
      <div className={styles.header}>
        <h2 className={styles.sectionTitle}>System Interactive Simulation</h2>
        <p className={styles.sectionSubtitle}>Experience the workflow of our AI + IoT sorting platform.</p>
      </div>

      <div className={styles.stepper}>
        {steps.map(step => (
          <div key={step.id} className={`${styles.step} ${activeStep >= step.id ? styles.activeStep : ''} ${activeStep === step.id ? styles.currentStep : ''}`}>
            <div className={styles.stepCircle}>{step.id}</div>
            <div className={styles.stepLabel}>{step.label}</div>
            {step.id !== 5 && <div className={styles.stepConnector}></div>}
          </div>
        ))}
      </div>

      <div className={`glass-panel-heavy ${styles.mainDashboard}`}>
        <AnimatePresence mode="wait">
          {/* Step 1 */}
          {activeStep === 1 && (
            <motion.div key="step1" className={styles.viewState} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className={styles.iconWrapper}><Box size={64} className="glow-text-blue" /></div>
              <h3>System Ready</h3>
              <p>Initialize a real-time sorting sequence with a randomly generated object.</p>
              <button 
                className="btn-primary" 
                style={{display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'linear-gradient(135deg, #00F0FF, #9D00FF)', padding: '1.2rem 2.5rem', fontSize: '1.2rem'}} 
                onClick={handleRandomStart}
              >
                <Shuffle size={24} /> Generate & Insert Waste
              </button>
            </motion.div>
          )}

          {/* Step 2 */}
          {activeStep === 2 && (
            <motion.div key="step2" className={styles.viewState} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className={styles.scanningContainer}>
                <ScanLine size={64} className={styles.scannerIcon} color={selectedWaste === 'Organic' ? "#00FF66" : selectedWaste === 'Metal' ? "#FFF" : "#00F0FF"} />
                <div className={styles.scanLineAnim} style={{background: selectedWaste === 'Organic' ? "#00FF66" : selectedWaste === 'Metal' ? "#FFF" : "#00F0FF"}}></div>
              </div>
              <h3>Analyzing: "{itemName}"</h3>
              <div className={styles.dataGrid}>
                <div className={styles.dataBox}><span>RGB Sensor</span><div style={{color: `rgb(${sensorData.r}, ${sensorData.g}, ${sensorData.b})`, fontWeight: 'bold'}}>R:{sensorData.r} G:{sensorData.g} B:{sensorData.b}</div></div>
                <div className={styles.dataBox}><span>Moisture Level</span><div className={styles.valBlue} style={{color: sensorData.moisture > 50 ? '#00FF66' : '#00F0FF'}}>{sensorData.moisture}%</div></div>
                <div className={styles.dataBox}><span>Proximity & Material</span><div className={sensorData.inductive ? styles.valGreen : (sensorData.ir ? styles.valBlue : styles.valRed)} style={sensorData.inductive ? {color: '#FFF'} : {}}>{sensorData.inductive ? "INDUCTIVE / METAL" : (sensorData.ir ? "IR REFLECTION" : "NON-REFLECTIVE")}</div></div>
              </div>
            </motion.div>
          )}

          {/* Step 3 */}
          {activeStep === 3 && (
            <motion.div key="step3" className={styles.viewState} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Cpu size={64} color="#9D00FF" className={styles.pulseAnim} />
              <h3>Neural Network Processing</h3>
              <p className={styles.labelSub}>Powered by Scikit-learn Random Forest Model</p>
              
              <div className={styles.mlFlow}>
                 <div className={styles.mlNode}>Sensor Array Input</div>
                 <div className={styles.mlArrow}>&rarr;</div>
                 <div className={styles.mlNode}>Hidden Layers</div>
                 <div className={styles.mlArrow}>&rarr;</div>
                 <div className={styles.mlNodeActive}>Classification</div>
              </div>

              {prediction && (
                <motion.div className={styles.predictionResult} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  Predicted Class: <span style={{color: prediction.type === 'Organic' ? '#00FF66' : prediction.type === 'Metal' ? '#FFFFFF' : '#00F0FF', textShadow: '0 0 10px rgba(255,255,255,0.3)'}}>{prediction.type}</span>
                  <div style={{fontSize: '0.9rem', color: '#888', marginTop: '0.5rem', fontWeight: 'normal'}}>Confidence: {prediction.conf.toFixed(2)}%</div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 4 */}
          {activeStep === 4 && (
            <motion.div key="step4" className={styles.viewState} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Layers size={64} color="#00FF66" />
              <h3>Automated Segregation</h3>
              <div className={styles.routingMechanism}>
                <motion.div 
                  className={styles.wasteItem}
                  initial={{ y: -50, x: 0 }}
                  animate={{ y: 50, x: getTargetX() }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                >
                  {itemName}
                </motion.div>
                <div className={styles.binsRow}>
                  <div className={`${styles.bin} ${prediction?.type === 'Organic' ? styles.targetBin : ''}`} style={prediction?.type === 'Organic' ? {borderColor: '#00FF66', boxShadow: '0 -5px 15px rgba(0,255,102,0.4)', color: '#00FF66', backgroundColor: 'rgba(0,255,102,0.05)'} : {}}>Organic</div>
                  <div className={`${styles.bin} ${prediction?.type === 'Plastic' ? styles.targetBin : ''}`}>Plastic</div>
                  <div className={`${styles.bin} ${prediction?.type === 'Metal' ? styles.targetBin : ''}`} style={prediction?.type === 'Metal' ? {borderColor: '#FFF', boxShadow: '0 -5px 15px rgba(255,255,255,0.4)', color: '#FFF', backgroundColor: 'rgba(255,255,255,0.05)'} : {}}>Metal</div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 5 */}
          {activeStep === 5 && (
            <motion.div key="step5" className={styles.viewState} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className={styles.chainContainer}>
                <Share2 size={64} className="glow-text-blue" />
                <h3>Immutable Ledger Logged</h3>
                <p className={styles.labelSub}>Powered by Ethereum Virtual Machine</p>
                
                <motion.div className={styles.blockchainBlock} initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                  <div className={styles.blockHash}>Hash: 0x{Math.random().toString(16).substr(2, 8)}...{Math.random().toString(16).substr(2, 4)}</div>
                  <div className={styles.blockData}>
                    <div><strong>Detected Item:</strong> {itemName}</div>
                    <div><strong>Category:</strong> <span style={{color: prediction?.type === 'Organic' ? '#00FF66' : prediction?.type === 'Metal' ? '#FFFFFF' : '#00F0FF'}}>{prediction?.type}</span></div>
                    <div><strong>Model Confidence:</strong> {prediction?.conf.toFixed(2)}%</div>
                    <div><strong>Timestamp:</strong> {new Date().toLocaleTimeString()}</div>
                  </div>
                </motion.div>
                <button className="btn-primary" style={{marginTop: '2rem'}} onClick={handleRandomStart}>Run Another Item</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
