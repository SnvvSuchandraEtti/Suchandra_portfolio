import React, { useState } from 'react';
import { personalData } from '../constants';
import { ExternalLink, Github, ChevronRight, BarChart3, Users, Zap, Timer, Star, MapPin, Database, Activity, Target, LayoutTemplate, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(personalData.projects.map(p => p.category)))];

  const filteredProjects = filter === 'All' 
    ? personalData.projects 
    : personalData.projects.filter(p => p.category === filter);

  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="w-3.5 h-3.5 text-primary" />;
      case 'BarChart3': return <BarChart3 className="w-3.5 h-3.5 text-secondary" />;
      case 'Zap': return <Zap className="w-3.5 h-3.5 text-yellow-500" />;
      case 'Timer': return <Timer className="w-3.5 h-3.5 text-green-500" />;
      case 'Star': return <Star className="w-3.5 h-3.5 text-orange-500" />;
      case 'MapPin': return <MapPin className="w-3.5 h-3.5 text-red-500" />;
      case 'Database': return <Database className="w-3.5 h-3.5 text-blue-500" />;
      case 'Activity': return <Activity className="w-3.5 h-3.5 text-pink-500" />;
      case 'Target': return <Target className="w-3.5 h-3.5 text-cyan-500" />;
      case 'ShieldCheck': return <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />;
      default: return <Zap className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 container mx-auto px-6">
      {/* Header */}
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[150px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-6 relative z-10"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-secondary">
            Featured Projects
          </span>
        </motion.h2>
        <p className="text-gray-400 max-w-2xl mx-auto relative z-10 text-lg leading-relaxed">
          Explore a curated collection of innovative applications, featuring AI integrations, complex system architectures, and user-centric designs.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative group overflow-hidden ${
              filter === cat 
                ? 'text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] bg-white/10 border border-primary/50' 
                : 'text-gray-400 hover:text-white border border-white/5 hover:border-white/20'
            }`}
          >
            {filter === cat && (
              <motion.div 
                layoutId="activeTab"
                className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {cat} 
            </span>
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div 
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-[#0f172a] rounded-2xl border border-white/10 overflow-hidden flex flex-col hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image Section */}
              <div className="relative h-60 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent opacity-80 z-10"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay Links */}
                <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="p-2.5 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white hover:bg-primary hover:border-primary hover:scale-110 transition-all shadow-lg" title="View Code">
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 text-white text-xs font-bold rounded-full shadow-lg group-hover:bg-primary/80 group-hover:border-primary/20 transition-colors">
                    {project.category}
                  </span>
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-6 flex-1 flex flex-col relative z-20 -mt-12">
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-primary font-mono bg-primary/10 px-2 py-0.5 rounded border border-primary/20">{project.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-1">
                    {project.title.split(' - ')[0]}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed h-10 mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Stats Row */}
                {project.stats && (
                  <div className="grid grid-cols-3 gap-2 mb-6 py-3 border-y border-white/5 bg-white/[0.02] rounded-lg">
                    {project.stats.slice(0, 3).map((stat, idx) => (
                      <div key={idx} className="text-center px-1">
                        <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500 uppercase tracking-wider mb-1">
                          {getStatIcon(stat.icon)} {stat.label}
                        </div>
                        <div className="text-xs font-bold text-white truncate">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-2.5 py-1 bg-white/5 rounded-md text-xs text-gray-300 border border-white/5 group-hover:border-white/10 transition-colors">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2.5 py-1 bg-white/5 rounded-md text-xs text-gray-500 border border-white/5">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <Link 
                  to={`/projects/${project.id}`}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-white/5 to-white/0 border border-white/10 text-white font-medium hover:from-primary/20 hover:to-secondary/20 hover:border-primary/30 transition-all flex items-center justify-center gap-2 group/btn relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    View Case Study 
                    <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform text-primary" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};