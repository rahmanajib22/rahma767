import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MagneticButton } from '../components/MagneticButton';
import { ArrowDown, Star } from 'lucide-react';
import { NeuralRift, VoidBloom, QuantumDrift } from '../components/Animations';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  
  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-cream px-6 py-20">
      
      {/* Decorative Stickers with Quantum Drift */}
      <QuantumDrift className="absolute top-[15%] left-[5%] md:left-[15%] z-10" intensity={15}>
        <motion.div 
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 10 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-24 h-24 bg-pink rounded-full flex items-center justify-center shadow-lg transform rotate-12"
        >
          <span className="font-serif italic text-brown text-center leading-tight text-sm">Product<br/>Vision</span>
        </motion.div>
      </QuantumDrift>

      <QuantumDrift className="absolute bottom-[20%] right-[10%] z-10 hidden md:flex" intensity={20}>
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="w-32 h-32 bg-secondary rounded-full flex items-center justify-center shadow-lg"
        >
           <Star className="text-accent w-12 h-12 animate-spin-slow" />
        </motion.div>
      </QuantumDrift>

      <motion.div 
        style={{ y }} 
        className="z-20 text-center flex flex-col items-center relative"
      >
        <VoidBloom delay={0.2}>
          <div className="mb-6 flex items-center gap-3 justify-center">
               <div className="h-px w-12 bg-brown"></div>
               <span className="font-sans text-brown uppercase tracking-widest text-xs font-bold">UI/UX & Product Analysis</span>
               <div className="h-px w-12 bg-brown"></div>
          </div>
        </VoidBloom>

        <NeuralRift className="mb-6">
          <h1 className="font-serif font-medium text-6xl md:text-9xl text-brown leading-[0.9] tracking-tight">
            Rahma<br/>
            <span className="italic font-light text-accent">Nagib.</span>
          </h1>
        </NeuralRift>

        <VoidBloom delay={0.5}>
          <p className="max-w-xl text-brown/80 text-lg md:text-xl font-sans leading-relaxed mb-12 mx-auto">
            Designing digital experiences that feel <span className="font-serif italic text-accent bg-pink/30 px-2">intentional</span>, intuitive, and beautifully human.
          </p>
        </VoidBloom>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex gap-6 flex-wrap justify-center"
        >
          <MagneticButton onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth'})}>
            Explore Work
          </MagneticButton>
          <MagneticButton variant="outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>
            Let's Talk
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Hero Image Collage Element (Void Bloom Entrance) */}
      <VoidBloom delay={1} className="mt-16 relative w-full max-w-4xl h-[300px] md:h-[400px] hidden md:block">
         <div className="absolute inset-0 bg-secondary/20 rounded-t-[100px] blur-3xl" />
         <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
            alt="Abstract Moodboard"
            className="w-full h-full object-cover rounded-t-full opacity-80 mask-image-gradient"
            style={{ maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)' }}
         />
      </VoidBloom>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-brown/50"
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
};