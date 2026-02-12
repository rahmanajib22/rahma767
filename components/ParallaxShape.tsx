import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { QuantumDrift } from './Animations';

export const ParallaxShape: React.FC = () => {
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 2000], [0, 800]);
  const y2 = useTransform(scrollY, [0, 2000], [0, -400]);
  const rotate = useTransform(scrollY, [0, 2000], [0, 180]);

  return (
    <>
      {/* Top Right Organic Shape (Flower-ish) */}
      <motion.div
        style={{ y: y1, rotate }}
        className="fixed top-[-5%] right-[-5%] z-0 pointer-events-none hidden md:block"
      >
        <QuantumDrift intensity={20}>
            <div className="relative w-[500px] h-[500px] preserve-3d">
            {/* Petals simulated with gradients */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink/40 to-transparent blur-3xl" />
            <div className="absolute inset-10 rounded-[40%] bg-gradient-to-tr from-secondary to-white/50 backdrop-blur-md opacity-60 rotate-45 border border-white/20 shadow-soft" />
            <div className="absolute inset-10 rounded-[40%] bg-gradient-to-bl from-cream to-pink/30 backdrop-blur-md opacity-60 -rotate-12 border border-white/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-accent/20 rounded-full blur-xl" />
            </div>
        </QuantumDrift>
      </motion.div>

      {/* Bottom Left Floating Element */}
      <motion.div
        style={{ y: y2, rotate: useTransform(scrollY, [0, 2000], [0, -90]) }}
        className="fixed bottom-[10%] left-[-10%] z-0 pointer-events-none hidden md:block"
      >
        <QuantumDrift intensity={30}>
            <div className="relative w-[400px] h-[400px] preserve-3d">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent/10 to-transparent blur-3xl" />
            <div className="w-full h-full border-[20px] border-secondary/20 rounded-full transform rotateX(60deg) rotateY(20deg)" />
            <div className="absolute inset-20 border-[2px] border-brown/10 rounded-full transform rotateX(60deg) rotateY(-20deg)" />
            </div>
        </QuantumDrift>
      </motion.div>
    </>
  );
};