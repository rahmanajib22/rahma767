import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { Project } from '../types';
import { NeuralRift, VoidBloom, QuantumDrift } from '../components/Animations';
import { MagneticButton } from '../components/MagneticButton';
import { projects } from '../data';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onNext: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack, onNext }) => {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.id]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-cream relative z-50 overflow-hidden"
    >
        {/* Navigation Bar for Detail View */}
        <div className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-cream/80 backdrop-blur-md">
            <button 
                onClick={onBack} 
                className="flex items-center gap-2 text-brown hover:text-accent font-serif italic text-lg transition-colors group"
            >
                <div className="w-8 h-8 rounded-full border border-brown/20 flex items-center justify-center group-hover:bg-brown group-hover:text-cream transition-all">
                    <ArrowLeft size={16} />
                </div>
                Back to Works
            </button>
            <div className="hidden md:block text-xs uppercase tracking-widest text-brown/50">
                {project.category}
            </div>
        </div>

        {/* Hero Section */}
        <section className="relative w-full h-[80vh] overflow-hidden">
            <motion.div 
                className="absolute inset-0 z-0"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                 <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/40" />
            </motion.div>

            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
                <QuantumDrift intensity={10}>
                    <span className="inline-block py-1 px-4 rounded-full border border-white/30 text-white/80 text-xs uppercase tracking-widest backdrop-blur-md mb-6">
                        {project.year} — {project.client}
                    </span>
                </QuantumDrift>
                
                <NeuralRift>
                    <h1 className="text-6xl md:text-9xl font-serif text-white mb-6 leading-tight">
                        {project.title}
                    </h1>
                </NeuralRift>
                
                <VoidBloom delay={0.3}>
                    <p className="max-w-xl text-white/90 text-xl font-sans">
                        {project.description}
                    </p>
                </VoidBloom>
            </div>
            
            {/* Scroll Indicator */}
             <motion.div 
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
             >
                 <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
             </motion.div>
        </section>

        {/* Info Grid */}
        <section className="py-24 bg-cream px-6">
            <div className="container mx-auto max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24 border-b border-brown/10 pb-12">
                    <div className="col-span-1">
                        <h3 className="text-xs uppercase tracking-widest text-brown/50 mb-2">Role</h3>
                        <p className="text-brown font-serif italic text-xl">{project.role}</p>
                    </div>
                    <div className="col-span-1">
                        <h3 className="text-xs uppercase tracking-widest text-brown/50 mb-2">Timeline</h3>
                        <p className="text-brown font-serif italic text-xl">{project.year}</p>
                    </div>
                    <div className="col-span-2">
                        <h3 className="text-xs uppercase tracking-widest text-brown/50 mb-2">Tech Stack</h3>
                        <div className="flex flex-wrap gap-2">
                            {project.stack.map(tech => (
                                <span key={tech} className="px-3 py-1 bg-brown/5 rounded-full text-sm text-brown">{tech}</span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-16 mb-24">
                    <VoidBloom>
                        <h2 className="text-4xl font-serif text-brown mb-6">The <span className="text-accent italic">Challenge</span></h2>
                        <p className="text-brown/80 text-lg leading-relaxed">{project.challenge}</p>
                    </VoidBloom>
                    <VoidBloom delay={0.2}>
                         <h2 className="text-4xl font-serif text-brown mb-6">The <span className="text-secondary italic">Solution</span></h2>
                         <p className="text-brown/80 text-lg leading-relaxed">{project.solution}</p>
                    </VoidBloom>
                </div>

                {/* Results (Stats) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {project.results.map((res, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-soft text-center"
                        >
                            <h3 className="text-5xl md:text-6xl font-serif text-accent mb-2">{res.value}</h3>
                            <p className="text-brown/50 text-xs uppercase tracking-widest">{res.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Gallery */}
                <div className="space-y-12">
                     {project.gallery.map((img, i) => (
                         <VoidBloom key={i}>
                             <div className="rounded-2xl overflow-hidden shadow-2xl">
                                 <img src={img} alt={`Gallery ${i}`} className="w-full h-auto" />
                             </div>
                         </VoidBloom>
                     ))}
                </div>
            </div>
        </section>

        {/* Next Project Footer */}
        <div className="h-[40vh] bg-brown flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer" onClick={onNext}>
            <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                <img src={projects.find(p => p.id === (project.id % projects.length) + 1)?.image || project.image} className="w-full h-full object-cover" alt="Next BG" />
            </div>
            
            <div className="relative z-10 text-center">
                 <p className="text-white/50 text-xs uppercase tracking-widest mb-4">Next Project</p>
                 <NeuralRift>
                    <h2 className="text-5xl md:text-7xl font-serif text-white italic group-hover:scale-105 transition-transform duration-500">
                        {projects.find(p => p.id === (project.id % projects.length) + 1)?.title || "Next Work"}
                    </h2>
                 </NeuralRift>
                 <div className="mt-8">
                     <MagneticButton variant="outline" className="!text-white !border-white hover:!bg-white hover:!text-brown">
                         View Case Study
                     </MagneticButton>
                 </div>
            </div>
        </div>

    </motion.div>
  );
};