import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Layout, Smartphone, Code, BarChart, Zap } from 'lucide-react';
import { NeuralRift, VoidBloom } from '../components/Animations';

const skills = [
  { name: "UI Design", icon: Layout, level: 95 },
  { name: "UX Research", icon: BarChart, level: 90 },
  { name: "Prototyping", icon: Smartphone, level: 92 },
  { name: "Interaction", icon: Zap, level: 88 },
  { name: "Illustration", icon: PenTool, level: 85 },
  { name: "Frontend Basics", icon: Code, level: 75 },
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 bg-cream relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
           <NeuralRift>
               <h2 className="font-serif text-4xl md:text-6xl text-brown mb-4">My <span className="italic text-secondary">Toolkit</span></h2>
           </NeuralRift>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <VoidBloom key={index} delay={index * 0.1}>
                <div
                className="bg-white border border-brown/5 p-8 rounded-xl shadow-soft hover:shadow-lg transition-all"
                >
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-pink/20 rounded-full text-brown">
                    <skill.icon size={20} />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-brown">{skill.name}</h3>
                </div>
                
                <div className="w-full bg-brown/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 + (index * 0.1) }}
                    className="h-full bg-accent"
                    />
                </div>
                </div>
            </VoidBloom>
          ))}
        </div>
      </div>
    </section>
  );
};