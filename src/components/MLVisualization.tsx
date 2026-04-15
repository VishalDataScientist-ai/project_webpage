"use client";

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import styles from './Visualizers.module.css';

export default function MLVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width = canvas.parentElement?.clientWidth || 800;
    const height = canvas.height = 400;
    let animationFrameId: number;

    const particles: {x: number, y: number, vx: number, vy: number, color: string, type: string}[] = [];
    const colors = ['#00F0FF', '#00FF66', '#9D00FF'];

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: 'data'
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw Decision Boundaries
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width * 0.3, 0);
      ctx.lineTo(width * 0.4, height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(width * 0.6, 0);
      ctx.lineTo(width * 0.8, height);
      ctx.stroke();

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Force colors based on area to simulate classification
        if (p.x < width * 0.35) p.color = '#00F0FF';
        else if (p.x < width * 0.7) p.color = '#9D00FF';
        else p.color = '#00FF66';

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby points
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.sqrt(Math.pow(p.x - p2.x, 2) + Math.pow(p.y - p2.y, 2));
          if (dist < 50 && p.color === p2.color) {
            ctx.strokeStyle = p.color + '40'; // add transparency
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section className={`section ${styles.visContainer}`}>
      <motion.div 
        className={styles.textContent}
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2>Self-Learning Core</h2>
        <p>Our Random Forest clustering algorithm autonomously categorizes waste signatures, improving accuracy with every insertion.</p>
        <div className={styles.legend}>
          <div className={styles.legendItem}><span className={styles.dot} style={{background: '#00F0FF'}}></span> Plastic</div>
          <div className={styles.legendItem}><span className={styles.dot} style={{background: '#9D00FF'}}></span> Organic</div>
          <div className={styles.legendItem}><span className={styles.dot} style={{background: '#00FF66'}}></span> Metal</div>
        </div>
      </motion.div>
      <div className={styles.canvasWrapperBox}>
        <canvas ref={canvasRef} className={styles.dataCanvas} />
      </div>
    </section>
  );
}
