import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { projects } from '../data';
import { VoidBloom, NeuralRift } from '../components/Animations';

interface ProjectsProps {
  onProjectSelect: (project: Project) => void;
}

const ProjectCard: React.FC<{ project: Project; index: number; onClick: () => void }> = ({ project, index, onClick }) => {
  return (
    <VoidBloom delay={index * 0.1}>
        <div className="group relative w-full cursor-pointer" onClick={onClick}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200">
            <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-brown/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center text-brown transform scale-50 group-hover:scale-100 transition-transform duration-500">
                    <ArrowUpRight size={28} />
                </div>
            </div>
        </div>
        
        <div className="mt-6 flex justify-between items-start">
            <div>
                <h3 className="text-2xl font-serif text-brown group-hover:italic transition-all">{project.title}</h3>
                <p className="text-brown/60 text-sm mt-1">{project.description}</p>
            </div>
            <span className="text-xs font-bold uppercase tracking-widest border border-brown/20 px-3 py-1 rounded-full text-brown/50">{project.category}</span>
        </div>
        </div>
    </VoidBloom>
  );
};

export const Projects: React.FC<ProjectsProps> = ({ onProjectSelect }) => {
  return (
    <section id="projects" className="py-32 bg-secondary/10 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
            <NeuralRift>
                <h2 className="font-serif text-5xl md:text-7xl text-brown mb-4">Selected <span className="italic text-accent">Works</span></h2>
            </NeuralRift>
            <p className="text-brown/60 text-xl max-w-xl mt-4">A curated gallery of digital transformation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {projects.map((project, index) => (
            <div key={project.id} className={index % 2 === 1 ? "md:mt-24" : ""}>
               <ProjectCard project={project} index={index} onClick={() => onProjectSelect(project)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};