import React from 'react';
import { personalData } from '../constants';
import { Code2, Database, Globe, Wrench, BoxSelect, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export const Skills: React.FC = () => {
  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Languages': return <Code2 className="w-6 h-6" />;
      case 'Frameworks': return <Globe className="w-6 h-6" />;
      case 'Cloud/DB': return <Database className="w-6 h-6" />;
      case 'Fundamentals': return <BoxSelect className="w-6 h-6" />;
      case 'Tools': return <Terminal className="w-6 h-6" />;
      default: return <Wrench className="w-6 h-6" />;
    }
  };

  const categories = Array.from(new Set(personalData.skills.map(s => s.category)));

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 container mx-auto px-6">
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-secondary/10 blur-[150px] rounded-full pointer-events-none"></div>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6"
        >
          Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Technologies</span>
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg relative z-10 leading-relaxed">
          A comprehensive overview of my technical arsenal, honed through internships, competitive programming, and real-world project development.
        </p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 gap-8 relative z-10"
      >
        {categories.map((category) => (
          <motion.div 
            key={category} 
            variants={item}
            className="bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-primary/30 transition-all duration-300 group hover:shadow-2xl hover:shadow-primary/5 relative overflow-hidden"
          >
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 p-16 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>

            <div className="flex items-center gap-4 mb-8 pb-4 border-b border-white/5 relative z-10">
              <div className="p-3 bg-gradient-to-br from-white/10 to-transparent rounded-2xl text-white shadow-inner border border-white/10 group-hover:scale-110 transition-transform duration-300">
                {getCategoryIcon(category)}
              </div>
              <h2 className="text-2xl font-bold text-white tracking-wide">{category}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 relative z-10">
              {personalData.skills.filter(s => s.category === category).map((skill) => (
                <div key={skill.name} className="relative group/skill">
                  <div className="flex justify-between mb-2 items-center">
                    <div className="flex items-center gap-2.5">
                       <skill.icon className="w-5 h-5 transition-transform group-hover/skill:scale-110" style={{ color: skill.color }} />
                       <span className="font-medium text-gray-200 group-hover/skill:text-white transition-colors">{skill.name}</span>
                    </div>
                    <span className="text-sm font-mono text-gray-500 opacity-0 group-hover/skill:opacity-100 transition-opacity">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full bg-black/40 rounded-full h-2 overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full rounded-full relative overflow-hidden"
                      style={{ backgroundColor: skill.color }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Additional Design Element */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-24 text-center"
      >
         <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-primary/50 to-purple-500/50">
           <div className="px-6 py-2 bg-[#020617] rounded-full">
             <p className="text-sm text-gray-400">Always learning and exploring new technologies 🚀</p>
           </div>
         </div>
      </motion.div>
    </div>
  );
};