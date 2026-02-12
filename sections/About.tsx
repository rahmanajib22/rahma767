import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { NeuralRift, QuantumDrift } from '../components/Animations';

// A pure CSS/Tailwind recreation of a Sony DSC-W130 style camera (Back View)
// This renders if the user's custom image fails to load.
const RetroCamera = () => (
  <div className="relative w-full max-w-[420px] aspect-[1.3/1] bg-gradient-to-b from-[#ffc0cb] to-[#f4aab9] rounded-[24px] p-4 shadow-2xl border-t border-white/50 border-b-4 border-black/10 flex gap-3 select-none">
    
    {/* Metallic Shine Overlay */}
    <div className="absolute inset-0 rounded-[24px] bg-gradient-to-tr from-white/30 via-transparent to-transparent pointer-events-none z-10" />

    {/* Screen Area */}
    <div className="flex-1 bg-black rounded-[4px] border-[8px] border-[#222] relative overflow-hidden shadow-inner group">
       {/* The Image on the Screen - Replaced girl with a high-end camera lens detail */}
       <img 
         src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop" 
         alt="Camera Lens Detail" 
         className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
       />
       
       {/* Screen GUI Overlays */}
       <div className="absolute top-2 left-2 text-green-400 font-mono text-[10px] flex gap-2">
         <span>ISO 400</span>
       </div>
       <div className="absolute top-2 right-2 text-white font-mono text-[10px]">
         [ 120 ]
       </div>
       <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white/80 font-mono text-[8px] uppercase tracking-widest">
         SteadyShot
       </div>
       {/* Focus Box */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border border-white/50 opacity-50" />
       
       {/* Rec Indicator */}
       <div className="absolute top-2 right-1/2 translate-x-1/2 flex items-center gap-1">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-[8px] text-white font-mono">REC</span>
       </div>
    </div>

    {/* Controls Area (Right Side) */}
    <div className="w-12 flex flex-col items-center gap-2 py-1">
       {/* Zoom Rocker */}
       <div className="w-10 h-5 bg-gradient-to-b from-gray-200 to-gray-300 rounded-full border border-gray-400 shadow-sm flex items-center justify-between px-1.5 cursor-pointer hover:brightness-110 active:scale-95 transition-all">
          <span className="text-[6px] font-bold text-gray-500">W</span>
          <span className="text-[6px] font-bold text-gray-500">T</span>
       </div>

       {/* Mode Dial */}
       <div className="w-9 h-9 bg-gradient-to-br from-gray-100 to-gray-300 rounded-full border border-gray-400 shadow-md relative mt-1 rotate-12">
          <div className="absolute inset-1 border border-dashed border-gray-400 rounded-full opacity-50" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-red-500" />
       </div>

       {/* Menu Buttons */}
       <div className="flex gap-1.5">
         <div className="w-3 h-3 bg-gray-300 rounded-full shadow-sm border border-gray-400" />
         <div className="w-3 h-3 bg-gray-300 rounded-full shadow-sm border border-gray-400" />
       </div>

       {/* D-Pad */}
       <div className="w-9 h-9 bg-gradient-to-b from-gray-200 to-gray-300 rounded-full border border-gray-400 shadow-inner flex items-center justify-center mt-auto cursor-pointer hover:scale-105 transition-transform">
         <div className="w-3 h-3 bg-gray-100 rounded-full shadow-md" />
       </div>
       
       {/* Bottom Buttons */}
        <div className="flex gap-1.5 mt-1">
         <div className="w-2.5 h-2.5 bg-gray-300 rounded-full shadow-sm border border-gray-400" />
         <div className="w-2.5 h-2.5 bg-gray-300 rounded-full shadow-sm border border-gray-400" />
       </div>
    </div>
  </div>
);

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  
  const text = "I am a designer who believes that motion is not just decoration, but a language. My approach combines rigorous product analysis with high-fidelity visual design.";
  const words = text.split(" ");

  return (
    <section ref={containerRef} id="about" className="relative py-32 bg-cream overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Floating Camera Object Section */}
        <div className="relative h-[500px] w-full flex items-center justify-center perspective-[1000px]">
             {/* Ambient Glow Background */}
             <motion.div 
               style={{ rotate: x }}
               className="w-[70%] h-[70%] bg-gradient-to-tr from-pink/40 to-secondary/30 absolute rounded-full blur-[80px] opacity-60 pointer-events-none"
             />
             
             <QuantumDrift intensity={10} className="relative z-10 w-full flex items-center justify-center">
                 <motion.div 
                    className="relative w-full flex items-center justify-center z-20"
                    whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
                    transition={{ type: "spring", stiffness: 100, damping: 10 }}
                 >
                    {/* 
                        IMAGE LOGIC:
                        1. Tries to load 'about-camera.png' from the public folder.
                        2. If not found (onError), renders the CSS <RetroCamera /> instead.
                    */}
                    {!imageError ? (
                        <img 
                            src="/about-camera.png" 
                            onError={() => setImageError(true)}
                            alt="My Digital Camera" 
                            className="w-[90%] md:w-[85%] h-auto max-h-[400px] object-contain drop-shadow-2xl animate-float cursor-pointer"
                            onClick={() => alert("To use your own image: Rename your file to 'about-camera.png' and place it in the public folder!")}
                        />
                    ) : (
                        <div className="drop-shadow-2xl animate-float">
                            <RetroCamera />
                        </div>
                    )}
                 </motion.div>
             </QuantumDrift>
             
             {/* Decorative Badge */}
             <div className="absolute bottom-20 -right-4 md:right-10 bg-white/80 backdrop-blur-md text-brown font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-full shadow-lg z-30 border border-brown/10 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                REC • Portfolio
             </div>
        </div>

        {/* Text Reveal */}
        <div className="relative z-10">
          <NeuralRift className="mb-8 block">
            <h2 className="font-serif text-5xl font-medium text-brown">
                About Me
            </h2>
          </NeuralRift>
          
          <p className="text-xl md:text-2xl leading-relaxed font-sans text-brown/80 flex flex-wrap gap-x-2 gap-y-1">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.1, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.02 }}
                viewport={{ margin: "-10% 0px -10% 0px" }}
                className={word.includes("motion") || word.includes("analysis") ? "text-accent font-serif italic" : ""}
              >
                {word}
              </motion.span>
            ))}
          </p>

          <div className="mt-12 flex gap-12 border-t border-brown/10 pt-8">
            <div>
              <h3 className="text-accent font-serif text-4xl mb-1">4+</h3>
              <p className="text-brown/50 text-xs uppercase tracking-wider">Years Experience</p>
            </div>
            <div>
              <h3 className="text-accent font-serif text-4xl mb-1">35+</h3>
              <p className="text-brown/50 text-xs uppercase tracking-wider">Projects Delivered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};