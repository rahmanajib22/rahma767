import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
}

export const FlipCard: React.FC<FlipCardProps> = ({ front, back }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="h-[400px] w-full perspective-[1000px] cursor-pointer group"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative h-full w-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front Face */}
        <div 
          className="absolute inset-0 h-full w-full rounded-2xl bg-white border border-brown/5 shadow-soft p-8 text-center overflow-hidden backface-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white via-cream to-[#f0e6dd] opacity-50 z-0" />
            <div className="relative z-10 w-full h-full flex flex-col">
                {front}
            </div>
        </div>

        {/* Back Face */}
        <div 
          className="absolute inset-0 h-full w-full rounded-2xl bg-accent p-8 flex flex-col items-center justify-center text-center text-white overflow-hidden shadow-inner backface-hidden"
          style={{ 
            backfaceVisibility: "hidden", 
            transform: "rotateY(180deg)" 
          }}
        >
             {/* Texture/Noise */}
            <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none z-0" />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20 z-0" />
            
            <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
                 {back}
            </div>
        </div>
      </motion.div>
    </div>
  );
};