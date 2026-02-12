import React, { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Brain, Zap, Coffee, ArrowLeft, Heart, Wand2 } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { NeuralRift, QuantumDrift, VoidBloom } from '../components/Animations';

const StorySection: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode; align?: 'left' | 'right' }> = ({ title, children, icon, align = 'left' }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ margin: "-20% 0px" }}
    className={`flex flex-col md:flex-row gap-8 items-center mb-32 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}
  >
    <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-purple-300 shadow-[0_0_30px_rgba(168,85,247,0.2)] shrink-0">
      {icon}
    </div>
    <div className={`flex-1 text-center ${align === 'right' ? 'md:text-right' : 'md:text-left'}`}>
      <h3 className="text-3xl md:text-4xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200 mb-4">{title}</h3>
      <div className="text-lg md:text-xl text-purple-100/70 leading-relaxed font-sans">
        {children}
      </div>
    </div>
  </motion.div>
);

const VibeProject: React.FC<{ title: string; vibe: string; result: string }> = ({ title, vibe, result }) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 transition-colors group"
  >
    <div className="flex items-center justify-between mb-4">
      <h4 className="text-2xl font-serif text-white group-hover:text-purple-300 transition-colors">{title}</h4>
      <Wand2 className="text-purple-400 opacity-50 group-hover:opacity-100" />
    </div>
    <p className="text-purple-200/60 text-sm uppercase tracking-widest mb-2">The Vibe</p>
    <p className="text-white/80 italic mb-6">"{vibe}"</p>
    <div className="h-px w-full bg-white/10 mb-4" />
    <p className="text-purple-200/60 text-sm uppercase tracking-widest mb-2">The Reality</p>
    <p className="text-white/90">{result}</p>
  </motion.div>
);

export const CodingPortfolio: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0c29] text-white overflow-hidden relative selection:bg-purple-500 selection:text-white">
      
      {/* Dreamy Background */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-900/30 rounded-full blur-[100px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-pink-900/20 rounded-full blur-[120px]" />
         <div className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] bg-blue-900/20 rounded-full blur-[80px]" />
      </motion.div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 bg-[#0f0c29]/50 backdrop-blur-md border-b border-white/5">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors group"
        >
          <div className="w-8 h-8 rounded-full border border-purple-500/30 flex items-center justify-center group-hover:bg-purple-500/20 transition-all">
            <ArrowLeft size={14} />
          </div>
          <span className="font-serif italic">Return to Designer</span>
        </button>
        <div className="hidden md:flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10">
          <Sparkles size={12} className="text-purple-400" />
          <span className="text-xs uppercase tracking-widest text-purple-200/70">Vibe Coding Mode Active</span>
        </div>
      </nav>

      <div className="container mx-auto px-6 pt-40 relative z-10 pb-32">
        
        {/* Hero */}
        <div className="text-center mb-40">
           <QuantumDrift intensity={10}>
              <div className="inline-block mb-6">
                <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-300 px-6 py-2 rounded-full text-sm uppercase tracking-widest backdrop-blur-md">
                   The Alter Ego
                </span>
              </div>
           </QuantumDrift>
           
           <NeuralRift>
              <h1 className="text-6xl md:text-8xl font-serif text-white mb-8 leading-tight">
                 Coding with <br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 animate-gradient-x">Pure Vibe.</span>
              </h1>
           </NeuralRift>
           
           <p className="max-w-2xl mx-auto text-xl text-purple-100/60 leading-relaxed font-sans">
              I used to think code was a barrier. Now, it's my canvas. By merging design intuition with AI-assisted engineering, I manifest ideas instantly.
           </p>
        </div>

        {/* Narrative Journey */}
        <div className="max-w-4xl mx-auto">
           <StorySection title="The Awakening" icon={<Brain size={32} />}>
              <p>
                For years, I handed off my Figma files and prayed. I felt disconnected from the final product. 
                Then I discovered that modern coding isn't about memorizing syntax—it's about 
                <span className="text-purple-300 italic font-serif mx-1">articulating intent</span>.
                I realized I could speak to the computer the way I speak to a design team.
              </p>
           </StorySection>

           <StorySection title="The Flow State" icon={<Zap size={32} />} align="right">
              <p>
                Now, I use tools like Cursor and Replit not as text editors, but as co-creators. 
                I describe the 
                <span className="text-pink-300 italic font-serif mx-1">motion, the physics, the feeling</span> 
                and the AI translates my vibe into React components and Framer Motion logic. 
                It's like painting with logic.
              </p>
           </StorySection>

           <StorySection title="The Result" icon={<Heart size={32} />}>
              <p>
                This portfolio? It wasn't built by a team of engineers. It was built by one designer 
                having a conversation with an LLM. Vibe Coding bridges the gap between 
                "What if?" and "Here it is."
              </p>
           </StorySection>
        </div>

        {/* "Vibe Stack" */}
        <div className="my-40 text-center">
            <h2 className="text-3xl font-serif italic text-white mb-16">My Vibe Stack</h2>
            <div className="flex flex-wrap justify-center gap-6">
                {[
                    "Natural Language Prompts", 
                    "Cursor AI", 
                    "React 19", 
                    "Tailwind CSS", 
                    "Framer Motion", 
                    "Vercel",
                    "Coffee ☕️"
                ].map((item, i) => (
                    <VoidBloom key={item} delay={i * 0.1}>
                        <div className="px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all cursor-default text-lg text-purple-100">
                            {item}
                        </div>
                    </VoidBloom>
                ))}
            </div>
        </div>

        {/* Manifestations (Projects) */}
        <div className="mb-32">
            <div className="flex items-center gap-4 mb-12">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20" />
                <h2 className="text-2xl font-serif text-white/50 uppercase tracking-widest">Manifestations</h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <VibeProject 
                    title="This Portfolio"
                    vibe="I want it to feel like a high-end fashion magazine, but alive. It needs to breathe."
                    result="Implemented complex parallax scrolling, physics-based 'spring' animations, and a unified design system without writing raw CSS from scratch."
                />
                <VibeProject 
                    title="Neural Visualizer"
                    vibe="Make a brain that glows and shifts when you look at it. Cyberpunk but soft."
                    result="Three.js particle system driven by Simplex noise, reactive to mouse movement, deployed in under 4 hours."
                />
            </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-20 border-t border-white/5">
            <p className="text-purple-200/40 mb-8 font-serif italic text-xl">
                "The future of coding is natural language."
            </p>
            <MagneticButton onClick={onBack} variant="outline" className="!border-purple-500/50 !text-purple-300 hover:!bg-purple-500 hover:!text-white">
                Back to Reality
            </MagneticButton>
        </div>

      </div>
    </div>
  );
};