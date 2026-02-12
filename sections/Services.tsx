import React from 'react';
import { motion } from 'framer-motion';
import { FlipCard } from '../components/FlipCard';
import { Monitor, Search, Sparkles, TrendingUp } from 'lucide-react';
import { VoidBloom } from '../components/Animations';

const services = [
  {
    icon: <Monitor size={48} className="text-accent mb-4" />,
    title: "UI Engineering",
    desc: "Translating complex requirements into pixel-perfect, responsive interfaces using modern frameworks."
  },
  {
    icon: <Search size={48} className="text-accent mb-4" />,
    title: "UX Audit",
    desc: "Deep-dive heuristic evaluation of your existing product to uncover friction points and opportunities."
  },
  {
    icon: <Sparkles size={48} className="text-accent mb-4" />,
    title: "Product Strategy",
    desc: "Defining the 'Why' and 'How' of your product to ensure market fit and user adoption."
  },
  {
    icon: <TrendingUp size={48} className="text-accent mb-4" />,
    title: "Growth Design",
    desc: "Data-driven design adjustments that measurably increase user engagement and sales."
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-cream relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="bg-pink px-4 py-1 rounded-full text-brown text-xs uppercase font-bold tracking-widest mb-4 inline-block">My Expertise</span>
          <h2 className="font-serif text-4xl md:text-6xl text-brown mb-4 italic">Inside the <span className="not-italic font-bold">Process</span></h2>
          <p className="text-brown/60 font-sans">Hover to reveal the details.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <VoidBloom key={index} delay={index * 0.15}>
              <FlipCard 
                front={
                  <div className="h-full flex flex-col justify-between items-center py-6">
                    <div className="text-6xl font-serif italic text-secondary opacity-50 absolute top-0 right-0">0{index + 1}</div>
                    <div className="mt-8 p-4 bg-pink/20 rounded-full">{service.icon}</div>
                    <div>
                        <h3 className="text-2xl font-serif text-brown">{service.title}</h3>
                        <div className="w-8 h-px bg-brown/20 mx-auto mt-4" />
                    </div>
                  </div>
                }
                back={
                  <div className="h-full flex flex-col justify-center items-center">
                    <h3 className="text-2xl font-serif italic text-pink mb-4">{service.title}</h3>
                    <p className="text-white/90 text-sm leading-relaxed font-sans">{service.desc}</p>
                    <button className="mt-8 text-xs uppercase tracking-widest bg-white/10 border border-white/20 py-3 px-6 rounded-full mx-auto hover:bg-white/20 hover:scale-105 transition-all">
                        Learn More
                    </button>
                  </div>
                }
              />
            </VoidBloom>
          ))}
        </div>
      </div>
    </section>
  );
};