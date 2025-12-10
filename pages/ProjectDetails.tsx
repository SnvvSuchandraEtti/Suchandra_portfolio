import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { personalData } from '../constants';
import { ArrowLeft, Github, ExternalLink, Calendar, Layers, Sparkles, CheckCircle2, BarChart3, Users, Zap, Timer, Star, MapPin, Database, Activity, Target, LayoutTemplate } from 'lucide-react';

export const ProjectDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = personalData.projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAskAI = () => {
    const event = new CustomEvent('open-chat', { 
      detail: { query: `Tell me interesting details about the ${project?.title} project, including its tech stack and impact.` } 
    });
    window.dispatchEvent(event);
  };

  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="w-5 h-5 text-primary" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5 text-secondary" />;
      case 'Zap': return <Zap className="w-5 h-5 text-yellow-500" />;
      case 'Timer': return <Timer className="w-5 h-5 text-green-500" />;
      case 'Star': return <Star className="w-5 h-5 text-orange-500" />;
      case 'MapPin': return <MapPin className="w-5 h-5 text-red-500" />;
      case 'Database': return <Database className="w-5 h-5 text-blue-500" />;
      case 'Activity': return <Activity className="w-5 h-5 text-pink-500" />;
      case 'Target': return <Target className="w-5 h-5 text-cyan-500" />;
      case 'LayoutTemplate': return <LayoutTemplate className="w-5 h-5 text-purple-500" />;
      default: return <Zap className="w-5 h-5" />;
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Project Not Found</h2>
          <button 
            onClick={() => navigate('/projects')}
            className="text-primary hover:underline"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 container mx-auto px-6">
      <button 
        onClick={() => navigate('/projects')}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors group px-4 py-2 rounded-lg hover:bg-white/5 w-fit"
      >
        <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" /> Back to Projects
      </button>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left: Content (7 cols) */}
        <div className="lg:col-span-7 space-y-8 animate-fade-in-up">
          <div>
            <div className="flex items-center gap-3 mb-4">
               <span className="px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 text-primary border border-primary/20 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                 {project.category}
               </span>
               <span className="text-gray-500 text-sm flex items-center gap-1 px-3 py-1 bg-white/5 rounded-full border border-white/5">
                 <Calendar className="w-3 h-3" /> {project.date}
               </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">
              {project.title}
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed border-l-4 border-primary pl-6 py-1 italic bg-gradient-to-r from-primary/5 to-transparent rounded-r-xl">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {project.stats?.map((stat, idx) => (
               <div key={idx} className="p-5 bg-surface rounded-2xl border border-white/10 hover:border-primary/30 transition-all hover:-translate-y-1 shadow-lg hover:shadow-primary/5 group">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                       {getStatIcon(stat.icon)}
                    </div>
                    <span className="text-gray-400 text-xs uppercase tracking-wider font-semibold">{stat.label}</span>
                  </div>
                  <div className="text-2xl font-bold text-white pl-1">{stat.value}</div>
               </div>
            ))}
          </div>

          <div className="space-y-6">
             <h3 className="text-2xl font-bold text-white flex items-center gap-2">
               <Layers className="w-6 h-6 text-purple-500" /> Project Overview
             </h3>
             <p className="text-gray-400 leading-relaxed whitespace-pre-line text-lg">
               {project.fullDescription}
             </p>

             {project.features && (
               <div className="bg-gradient-to-br from-surface to-surface/50 rounded-2xl p-6 border border-white/10 shadow-inner">
                 <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" /> Key Features
                 </h4>
                 <div className="grid sm:grid-cols-2 gap-4">
                   {project.features.map((feature, i) => (
                     <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                       <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                       <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                     </div>
                   ))}
                 </div>
               </div>
             )}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map(tech => (
                <span key={tech} className="px-4 py-2 bg-[#0f172a] border border-white/10 rounded-lg text-gray-300 hover:border-primary/50 hover:text-white hover:bg-primary/10 transition-all cursor-default shadow-sm hover:shadow-primary/10">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Visuals & Actions (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-30 pointer-events-none z-10"></div>
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* AI Action Card */}
          <div className="p-1 rounded-2xl bg-gradient-to-br from-primary via-purple-500 to-secondary animate-gradient-x">
            <div className="bg-[#0f172a] rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles className="w-32 h-32 text-white" />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-400" /> AI Insights
                </h3>
                <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                  Curious about the implementation details or challenges faced? My AI assistant has the full context of this project!
                </p>
                <button 
                  onClick={handleAskAI}
                  className="w-full py-3.5 bg-white text-black font-bold rounded-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center gap-2 group/ai"
                >
                  <Sparkles className="w-4 h-4 text-purple-600 group-hover/ai:rotate-12 transition-transform" />
                  Ask AI about {project.title.split(' ')[0]}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {project.demoUrl && (
              <a href={project.demoUrl} className="w-full py-4 bg-primary hover:bg-cyan-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/25 hover:-translate-y-1 hover:shadow-cyan-500/40">
                Live Demo <ExternalLink className="w-5 h-5" />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} className="w-full py-4 bg-surface border border-white/10 hover:border-white/30 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:-translate-y-1 hover:bg-white/5">
                View Source Code <Github className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};