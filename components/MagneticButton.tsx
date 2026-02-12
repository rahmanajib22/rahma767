import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { echoCollapseVariants } from './Animations';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({ 
  children, 
  className = "", 
  onClick,
  variant = 'primary'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current?.getBoundingClientRect() || { height: 0, width: 0, left: 0, top: 0 };
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  // Editorial Style: Green Pill or Dark Outline
  const baseStyles = "relative px-10 py-4 rounded-full font-serif italic text-lg tracking-wide overflow-hidden group shadow-lg";
  const variantsStyles = {
    primary: "bg-accent text-white hover:bg-green-800",
    outline: "border-2 border-accent text-accent hover:bg-accent hover:text-white bg-transparent"
  };

  return (
    <motion.div
      ref={ref}
      className="inline-block"
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
    >
      <motion.button 
        onClick={onClick}
        className={`${baseStyles} ${variantsStyles[variant]} ${className}`}
        variants={echoCollapseVariants}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        
        {/* Echo Ripple Element */}
        <motion.div 
            className="absolute inset-0 bg-white/20 rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            whileTap={{ scale: 1.5, opacity: 1 }}
            transition={{ duration: 0.4 }}
        />
      </motion.button>
    </motion.div>
  );
};