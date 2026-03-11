import React from 'react';
import { motion } from 'framer-motion';
import './AnimatedBackground.css';

const AnimatedBackground = () => {
  return (
    <div className="animated-background">
      <motion.div
        className="orb orb-1"
        animate={{
          x: ['0%', '20%', '-20%', '0%'],
          y: ['0%', '-20%', '20%', '0%'],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="orb orb-2"
        animate={{
          x: ['0%', '-30%', '30%', '0%'],
          y: ['0%', '30%', '-30%', '0%'],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="orb orb-3"
        animate={{
          x: ['0%', '40%', '-40%', '0%'],
          y: ['0%', '10%', '-10%', '0%'],
          scale: [1, 1.5, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Optional grid overlay for texture */}
      <div className="bg-grid"></div>
      {/* Noise overlay for premium aesthetic */}
      <div className="bg-noise"></div>
    </div>
  );
};

export default AnimatedBackground;
