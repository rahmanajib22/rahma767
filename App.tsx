import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { ParallaxShape } from './components/ParallaxShape';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Services } from './sections/Services';
import { Projects } from './sections/Projects';
import { Contact } from './sections/Contact';
import { CodingPortfolio } from './pages/CodingPortfolio';
import { ProjectDetail } from './pages/ProjectDetail';
import { Project } from './types';
import { projects } from './data';

const App: React.FC = () => {
  const [mode, setMode] = useState<'design' | 'code'>('design');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const toggleMode = () => {
    setMode(prev => prev === 'design' ? 'code' : 'design');
    setSelectedProjectId(null); // Reset detail view when switching modes
  };

  const handleProjectSelect = (project: Project) => {
    setSelectedProjectId(project.id);
  };

  const handleBackToHome = () => {
    setSelectedProjectId(null);
  };

  const handleNextProject = () => {
    if (selectedProjectId) {
      const nextId = (selectedProjectId % projects.length) + 1;
      setSelectedProjectId(nextId);
      window.scrollTo(0,0);
    }
  };

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  // When we are in 'design' mode, we might be viewing the home page OR the project detail page.
  // We use a simple conditional rendering logic inside the 'design' block.

  return (
    <div className={`min-h-screen text-white selection:bg-accent selection:text-primary ${mode === 'code' ? 'bg-[#0f0c29]' : 'bg-primary'}`}>
      
      {/* Custom Cursor always active */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>
      
      {/* Navigation manages the mode switching. 
          If in Detail View, we might want to hide the standard Navbar or let it act as a "Home" button 
      */}
      {!selectedProjectId && <Navbar currentMode={mode} onToggleMode={toggleMode} />}
      
      <AnimatePresence mode="wait">
        {mode === 'design' ? (
          <>
            {selectedProjectId && selectedProject ? (
              <ProjectDetail 
                 key="detail" 
                 project={selectedProject} 
                 onBack={handleBackToHome}
                 onNext={handleNextProject}
              />
            ) : (
              <motion.main
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                transition={{ duration: 0.5 }}
              >
                <ParallaxShape />
                <Hero />
                <About />
                <Skills />
                <Services />
                {/* Pass the handler to the Projects section */}
                <Projects onProjectSelect={handleProjectSelect} />
                <Contact />
              </motion.main>
            )}
          </>
        ) : (
          <motion.div
            key="code"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CodingPortfolio onBack={() => setMode('design')} />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default App;