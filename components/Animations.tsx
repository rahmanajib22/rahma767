import React from 'react';
import { motion, Variants } from 'framer-motion';

// 1. NEURAL RIFT: Layers split, reconnect, and pulse.
// INTENSIFIED: Higher opacity, larger offset range.
export const NeuralRift: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  return (
    <div className={`relative inline-block group ${className}`}>
      {/* Ghost Layer 1 (Pink/Red Shift) */}
      <motion.div
        className="absolute inset-0 text-red/60 opacity-0 pointer-events-none select-none z-[-1]"
        animate={{
          x: [0, -4, 4, -2, 0],
          y: [0, 2, -2, 0],
          opacity: [0, 0.6, 0],
          filter: ["blur(0px)", "blur(2px)", "blur(0px)"]
        }}
        transition={{
          duration: 0.2, // Fast glitch
          repeat: Infinity,
          repeatDelay: 3, // Occurs every 3 seconds
          ease: "easeInOut"
        }}
      >
        {children}
      </motion.div>

      {/* Ghost Layer 2 (Green/Accent Shift) */}
      <motion.div
        className="absolute inset-0 text-accent/60 opacity-0 pointer-events-none select-none z-[-2]"
        animate={{
          x: [0, 4, -4, 2, 0],
          y: [0, -2, 2, 0],
          opacity: [0, 0.5, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 0.25,
          repeat: Infinity,
          repeatDelay: 3.1, // Slightly offset from layer 1
          ease: "easeInOut"
        }}
      >
        {children}
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

// 2. QUANTUM DRIFT: Elements glide, phase, and slightly misalign.
// INTENSIFIED: Faster duration (6s vs 12s) and larger movement range.
export const QuantumDrift: React.FC<{ children: React.ReactNode; className?: string; intensity?: number }> = ({ 
  children, 
  className = "",
  intensity = 20 // Increased default intensity
}) => {
  return (
    <motion.div
      className={className}
      animate={{
        x: [0, intensity, -intensity/2, intensity/2, 0],
        y: [0, -intensity/2, intensity, -intensity, 0],
        rotate: [0, 1, -1, 0.5, 0],
      }}
      transition={{
        duration: 8, // Faster for visibility
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut"
      }}
    >
      <motion.div
        animate={{ opacity: [0.9, 1, 0.85, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

// 3. VOID BLOOM: Starts from nothing... expands, fractures, blossoms.
// INTENSIFIED: Lower start scale (0.5), higher blur (20px).
export const VoidBloom: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ 
  children, 
  delay = 0, 
  className = "" 
}) => {
  return (
    <motion.div
      className={className}
      initial={{ 
        scale: 0.5, 
        opacity: 0, 
        filter: "blur(20px)",
        y: 40
      }}
      whileInView={{ 
        scale: 1, 
        opacity: 1, 
        filter: "blur(0px)",
        y: 0
      }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 1.0, 
        delay: delay,
        type: "spring",
        bounce: 0.3
      }}
    >
      {children}
    </motion.div>
  );
};

// 4. ECHO COLLAPSE: Repeats, lags, then snaps back.
export const echoCollapseVariants: Variants = {
  initial: { scale: 1, boxShadow: "0 0 0 0 rgba(44, 74, 59, 0)" },
  hover: { 
    scale: 1.05,
    transition: { duration: 0.2 }
  },
  tap: { 
    scale: 0.9,
    boxShadow: "0 0 0 15px rgba(44, 74, 59, 0)", 
    transition: { 
      type: "spring",
      stiffness: 500,
      damping: 10
    }
  }
};
