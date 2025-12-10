import React from 'react';
import { personalData } from '../constants';
import { Briefcase } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 container mx-auto px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-12 text-center">Professional Journey</h1>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 h-full w-px bg-white/10 transform -translate-x-1/2 hidden md:block"></div>
          
          <div className="space-y-12">
            {personalData.experience.map((exp, index) => (
              <div key={exp.id} className={`flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content */}
                <div className="flex-1">
                  <div className={`bg-surface border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors shadow-lg ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <div className="flex flex-col gap-2 mb-4">
                       <h2 className="text-2xl font-bold text-white">{exp.role}</h2>
                       <h3 className="text-lg text-primary font-medium">{exp.company}</h3>
                       <span className="text-sm text-gray-500 font-mono">{exp.duration}</span>
                    </div>
                    <p className="text-gray-400 mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    {exp.mentor && (
                      <p className="text-sm text-gray-500 italic mb-4">
                        Mentors: {exp.mentor}
                      </p>
                    )}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                      {exp.skills.map(s => (
                        <span key={s} className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 border border-white/5">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="hidden md:flex items-center justify-center w-12 flex-shrink-0">
                  <div className="w-12 h-12 bg-background border-4 border-surface rounded-full flex items-center justify-center z-10 shadow-xl">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
