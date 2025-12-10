import React from 'react';
import { Hero } from '../components/Hero';
import { personalData } from '../constants';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ExternalLink, 
  Github, 
  Calendar, 
  Users, 
  Lightbulb, 
  Zap,
  Target,
  Trophy,
  Code
} from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden">
      <Hero />
      
      {/* About Section */}
      <section id="about" className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-start mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              About Me
            </h2>
            <p className="text-gray-400 mt-2 max-w-2xl">
              Learn about my journey, expertise, and what drives me to create exceptional digital experiences.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Left Image Card */}
            <div className="w-full lg:w-1/3 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-surface">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" 
                  alt="About" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Code className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">Full-Stack Developer</p>
                      <p className="text-gray-400 text-xs">3+ Years Experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="w-full lg:w-2/3 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Passionate Tech Innovator & <span className="text-primary">Digital Craftsman</span>
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  I'm a third-year B.Tech CSE student at Aditya Engineering College with a deep passion for creating innovative solutions that bridge cutting-edge technology with exceptional user experiences. My journey began with curiosity about how technology can transform lives, and that curiosity continues to drive my pursuit of excellence.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  Specializing in full-stack development, mobile engineering, and artificial intelligence, I've successfully delivered 10+ projects while maintaining a focus on performance optimization and user-centric design.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-surface rounded-xl border border-white/5 text-center hover:border-primary/30 transition-colors">
                  <h4 className="text-3xl font-bold text-primary mb-1">{personalData.stats.projects}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Projects Completed</p>
                </div>
                <div className="p-4 bg-surface rounded-xl border border-white/5 text-center hover:border-primary/30 transition-colors">
                  <h4 className="text-3xl font-bold text-purple-500 mb-1">{personalData.stats.certifications}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Certifications</p>
                </div>
                <div className="p-4 bg-surface rounded-xl border border-white/5 text-center hover:border-primary/30 transition-colors">
                  <h4 className="text-3xl font-bold text-green-500 mb-1">{personalData.stats.problemsSolved}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Coding Problems</p>
                </div>
                <div className="p-4 bg-surface rounded-xl border border-white/5 text-center hover:border-primary/30 transition-colors">
                  <h4 className="text-3xl font-bold text-orange-500 mb-1">{personalData.stats.hackathons}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Hackathons Won</p>
                </div>
              </div>

              {/* Soft Skills Cards */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-surface rounded-xl border border-white/5 flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded-lg text-primary"><Lightbulb className="w-5 h-5" /></div>
                  <div>
                    <h5 className="text-white font-bold text-sm">Innovation Mindset</h5>
                    <p className="text-xs text-gray-400 mt-1">Approaching challenges with creative problem-solving.</p>
                  </div>
                </div>
                <div className="p-4 bg-surface rounded-xl border border-white/5 flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded-lg text-purple-500"><Code className="w-5 h-5" /></div>
                  <div>
                    <h5 className="text-white font-bold text-sm">Technical Excellence</h5>
                    <p className="text-xs text-gray-400 mt-1">Proficient in 7+ programming languages.</p>
                  </div>
                </div>
                <div className="p-4 bg-surface rounded-xl border border-white/5 flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded-lg text-blue-500"><Users className="w-5 h-5" /></div>
                  <div>
                    <h5 className="text-white font-bold text-sm">Team Leadership</h5>
                    <p className="text-xs text-gray-400 mt-1">Led technical workshops reaching 2500+ students.</p>
                  </div>
                </div>
                <div className="p-4 bg-surface rounded-xl border border-white/5 flex items-start gap-4">
                  <div className="p-2 bg-white/5 rounded-lg text-green-500"><Target className="w-5 h-5" /></div>
                  <div>
                    <h5 className="text-white font-bold text-sm">Results-Driven</h5>
                    <p className="text-xs text-gray-400 mt-1">Consistently delivering projects with measurable impact.</p>
                  </div>
                </div>
              </div>

              <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-bold hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                Let's Collaborate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-[#0b1221]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-2">Technical <span className="text-purple-500">Skills</span></h2>
            <p className="text-gray-400">My specialized technical expertise in programming, frameworks, and development tools</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {personalData.skills.map((skill, idx) => (
              <div key={idx} className="group p-6 bg-surface border border-white/5 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner shadow-white/5">
                  <Zap className={`w-8 h-8 ${idx % 2 === 0 ? 'text-primary' : 'text-purple-500'}`} />
                </div>
                <h3 className="text-white font-medium">{skill.name}</h3>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-purple-500" style={{ width: `${skill.proficiency}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-gray-400">Explore my most impactful work combining technical excellence with creative solutions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {personalData.projects.slice(0, 3).map((project) => (
              <div key={project.id} className="bg-surface rounded-2xl overflow-hidden border border-white/10 group hover:border-primary/50 transition-all duration-300 flex flex-col">
                {/* Header Image Area with Tint */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-900 to-slate-900">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full shadow-lg">Featured</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title.split('-')[0]}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2 font-medium">{project.category}</p>
                  <p className="text-gray-400 text-sm mb-6 flex-1 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.slice(0, 4).map(tech => (
                      <span key={tech} className="px-2 py-1 bg-background rounded text-xs text-gray-400 border border-white/5">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-1 bg-background rounded text-xs text-gray-400 border border-white/5">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <button 
                      onClick={() => navigate(`/projects/${project.id}`)}
                      className="text-white text-sm font-medium hover:text-primary flex items-center gap-1 transition-colors"
                    >
                      View Details <ArrowRight className="w-3 h-3" />
                    </button>
                    <div className="flex gap-3">
                      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <Github className="w-4 h-4" />
                      </a>
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-white/10 bg-surface text-white font-medium hover:bg-white/5 transition-all"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-[#0b1221] relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-2">Experience</h2>
            <p className="text-gray-400">My professional journey and internships</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {personalData.experience.map((exp) => (
              <div key={exp.id} className="bg-surface rounded-xl p-8 border border-white/5 hover:border-primary/30 transition-all group">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
                       <BriefcaseIcon className="w-3 h-3" />
                       <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 whitespace-nowrap">
                    {exp.duration}
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {exp.description}
                </p>

                <div className="space-y-4">
                   <div>
                      <h4 className="text-sm font-bold text-white mb-2">Key Responsibilities:</h4>
                      <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                        <li>Developing enterprise-class applications.</li>
                        <li>Optimizing performance through state management.</li>
                        <li>Collaborating in agile environments.</li>
                      </ul>
                   </div>
                   
                   <div className="flex flex-wrap gap-2 pt-2">
                     {exp.skills.map(skill => (
                       <span key={skill} className="px-2 py-1 bg-background rounded border border-white/10 text-xs text-gray-500">
                         {skill}
                       </span>
                     ))}
                   </div>
                </div>
              </div>
            ))}
             <div className="text-center mt-8">
               <Link to="/experience" className="text-sm text-gray-400 hover:text-white flex items-center justify-center gap-2 transition-colors">
                  View Full Experience <ArrowRight className="w-4 h-4" />
               </Link>
             </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certificates" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-white mb-2">My <span className="text-purple-500">Certifications</span></h2>
             <p className="text-gray-400">A showcase of my technical achievements and participation in various events</p>
          </div>

          <div className="flex justify-center gap-6 mb-12">
            <div className="px-8 py-4 bg-surface rounded-xl border border-white/10 flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                 <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white">{personalData.stats.certifications}</h4>
                <p className="text-xs text-gray-400">Technical Certifications</p>
              </div>
            </div>
            <div className="px-8 py-4 bg-surface rounded-xl border border-white/10 flex items-center gap-4">
              <div className="p-3 bg-purple-500/10 rounded-full text-purple-500">
                 <AwardIcon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white">10+</h4>
                <p className="text-xs text-gray-400">Participation Certificates</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
             {personalData.certificates.slice(0, 3).map((cert) => (
                <div key={cert.id} className="bg-surface rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/30 transition-all group">
                   <div className="h-48 bg-[#0f172a] relative">
                      <img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                      <div className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                         <img src="https://ui-avatars.com/api/?name=N+P&background=random" className="w-4 h-4 rounded-full" alt="Issuer"/>
                         {cert.issuer}
                      </div>
                   </div>
                   <div className="p-5">
                      <h3 className="text-white font-bold leading-tight mb-2 min-h-[40px]">{cert.title}</h3>
                      <p className="text-xs text-gray-500 mb-4">{cert.date}</p>
                      <button className="text-primary text-xs font-bold hover:underline flex items-center gap-1">
                         View Details <ExternalLink className="w-3 h-3" />
                      </button>
                   </div>
                </div>
             ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="px-8 py-3 border border-white/10 rounded-lg text-white text-sm font-medium hover:bg-white/5 transition-colors">
              View All Certificates &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="contact" className="py-20 bg-gradient-to-t from-primary/10 to-transparent border-t border-white/5">
         <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to start a project?</h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8">
               I am currently open for full-time opportunities and freelance projects. Let's discuss how I can contribute to your team.
            </p>
            <a href={`mailto:${personalData.email}`} className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors inline-flex items-center gap-2">
               Get in Touch <ArrowRight className="w-4 h-4" />
            </a>
         </div>
      </section>
    </div>
  );
};

const BriefcaseIcon = ({className}: {className?: string}) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
)

const AwardIcon = ({className}: {className?: string}) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
)
