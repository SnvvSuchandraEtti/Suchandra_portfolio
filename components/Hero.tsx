import React, { useEffect, useState } from 'react';
import { Github, Linkedin, FileText, ArrowRight, Eye, Code2 } from 'lucide-react';
import { personalData } from '../constants';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = "Mobile Application Developer";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;
      if (index > fullText.length) {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-background">
      {/* Background Glow */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, delay: 4 }}
        className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-surface/50 border border-white/10 rounded-full backdrop-blur-md mx-auto lg:mx-0"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-medium text-gray-300">B.Tech CSE Student @ Aditya Engineering College</span>
            </motion.div>

            {/* Headings */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold tracking-tight text-white"
              >
                Suchandra <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Etti</span>
              </motion.h1>
              <div className="h-8">
                <span className="text-2xl text-gray-400 font-mono border-r-2 border-primary pr-2">
                  {text}<span className="animate-pulse">|</span>
                </span>
              </div>
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-gray-400 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Crafting innovative solutions at the intersection of modern web technologies, mobile applications, and artificial intelligence. 
              <span className="text-primary block mt-2 font-medium">Let's build something amazing together.</span>
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <Link 
                to="/projects"
                className="px-8 py-3.5 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full font-bold flex items-center gap-2 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all transform hover:-translate-y-1"
              >
                <Eye className="w-4 h-4" /> View My Work
              </Link>
              
              <a 
                href={personalData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-surface/50 border border-white/10 text-gray-300 rounded-full font-medium flex items-center gap-2 hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>

              <a 
                href={personalData.socials.resume}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-surface/50 border border-white/10 text-gray-300 rounded-full font-medium flex items-center gap-2 hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
              >
                <FileText className="w-4 h-4" /> Resume
              </a>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative perspective-1000"
          >
            <div className="relative w-[320px] h-[320px] lg:w-[500px] lg:h-[500px] mx-auto group">
              {/* Rotating Rings */}
              <div className="absolute inset-0 border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 border border-secondary/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-600 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              <div className="absolute inset-8 bg-surface rounded-full border-4 border-white/5 overflow-hidden shadow-2xl relative z-10">
                 <img 
                   src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop" 
                   alt="Suchandra Etti" 
                   className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
                 />
                 
                 {/* Floating Overlay Card */}
                 <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 p-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                     <Code2 className="w-5 h-5 text-primary" />
                   </div>
                   <div>
                     <p className="text-xs text-gray-400">Experience</p>
                     <p className="text-sm font-bold text-white">1 Year+</p>
                   </div>
                 </div>
              </div>
              
              {/* Floating Icons */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-10 p-3 bg-surface border border-white/10 rounded-xl shadow-xl z-20"
              >
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" className="w-8 h-8" alt="Flutter" />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-0 p-3 bg-surface border border-white/10 rounded-xl shadow-xl z-20"
              >
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="w-8 h-8" alt="React" />
              </motion.div>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em]">Scroll</span>
          <ArrowRight className="w-4 h-4 rotate-90 text-primary" />
        </motion.div>
      </div>
    </section>
  );
};