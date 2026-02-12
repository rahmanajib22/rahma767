import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Heart } from 'lucide-react';

export const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  const inputClasses = "w-full bg-white/50 border border-brown/10 rounded-lg px-6 py-4 text-brown text-lg focus:outline-none focus:border-accent focus:bg-white transition-all placeholder:text-brown/30 font-sans";

  return (
    <section id="contact" className="py-32 bg-accent relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="bg-cream rounded-3xl p-8 md:p-16 shadow-2xl text-center">
            <div className="inline-block bg-secondary p-3 rounded-full mb-6">
                <Heart className="text-accent fill-accent" size={24} />
            </div>
            
            <h2 className="font-serif text-5xl md:text-6xl text-brown mb-6">
                This lecture is for <span className="italic text-accent">You</span>, if...
            </h2>
            <p className="text-brown/60 text-xl mb-12">Wait, actually, this is just a contact form. But I'd love to hear from you!</p>

            <form onSubmit={handleSubmit} className="space-y-6 text-left max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brown/50 mb-2">Name</label>
                    <input type="text" className={inputClasses} required />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <label className="block text-xs font-bold uppercase tracking-widest text-brown/50 mb-2">Email</label>
                    <input type="email" className={inputClasses} required />
                </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <label className="block text-xs font-bold uppercase tracking-widest text-brown/50 mb-2">Message</label>
                <textarea rows={4} className={inputClasses} required />
            </motion.div>

            <div className="flex justify-center pt-8">
                <button
                disabled={isSubmitting || isSuccess}
                className="bg-accent text-white px-12 py-4 rounded-full font-serif italic text-xl hover:bg-green-900 transition-all duration-300 w-full md:w-auto shadow-lg hover:shadow-xl"
                >
                <span className="flex items-center justify-center gap-3">
                    {isSubmitting ? (
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    ) : isSuccess ? (
                    <>
                        <CheckCircle size={20} />
                        <span>Sent!</span>
                    </>
                    ) : (
                    <>
                        <span>Join the Lecture (Send)</span>
                    </>
                    )}
                </span>
                </button>
            </div>
            </form>
        </div>
      </div>
      
      <footer className="absolute bottom-0 w-full py-8 text-center text-white/40 text-sm font-mono">
        <p>Designed with Love & Logic.</p>
      </footer>
    </section>
  );
};