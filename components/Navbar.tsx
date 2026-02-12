import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentMode: 'design' | 'code';
  onToggleMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentMode, onToggleMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#services' },
    { name: 'Works', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (currentMode === 'code') {
      onToggleMode();
      setTimeout(() => {
         const targetId = href.replace('#', '');
         document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
        const targetId = href.replace('#', '');
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  if (currentMode === 'code') return null;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}
      >
        <div className="container mx-auto px-6">
          <div className={`flex items-center justify-between rounded-full px-8 py-3 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border border-brown/5 shadow-sm' : 'bg-transparent'}`}>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); }}
              className="font-serif italic font-bold text-2xl text-brown tracking-tight cursor-pointer z-50"
            >
              Rahma.
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-sm font-medium text-brown/70 hover:text-accent transition-colors uppercase tracking-widest relative group cursor-pointer"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
              
              <div className="h-6 w-px bg-brown/20 mx-2" />

              <button 
                onClick={onToggleMode}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 border border-purple-500/20 px-4 py-2 rounded-full transition-all group"
              >
                <Sparkles size={16} className="text-purple-600 group-hover:text-purple-800 transition-colors" />
                <span className="text-xs font-bold text-purple-700 group-hover:text-purple-900 uppercase tracking-widest">Vibe Coding</span>
              </button>
            </div>

            {/* Mobile Toggle */}
            <button 
                className="md:hidden text-brown cursor-pointer z-50"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="fixed inset-0 z-40 bg-cream flex items-center justify-center md:hidden"
            >
                <div className="flex flex-col items-center gap-8">
                    {links.map((link) => (
                        <a 
                            key={link.name} 
                            href={link.href}
                            onClick={(e) => handleScrollTo(e, link.href)}
                            className="text-3xl font-serif text-brown hover:italic hover:text-accent cursor-pointer"
                        >
                            {link.name}
                        </a>
                    ))}
                    <button 
                        onClick={() => { onToggleMode(); setIsMobileMenuOpen(false); }}
                        className="mt-8 flex items-center gap-2 bg-purple-100 text-purple-900 border border-purple-200 px-6 py-3 rounded-full font-bold shadow-lg"
                    >
                        <Sparkles size={20} />
                        Enter Vibe Coding
                    </button>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};