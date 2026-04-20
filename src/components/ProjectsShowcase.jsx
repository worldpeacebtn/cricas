import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Volume2, FileText, Clock } from 'lucide-react';

export default function ProjectsShowcase({ projects, onEvidenceClick }) {
  const [currentProject, setCurrentProject] = useState(0);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const project = projects[currentProject];

  const getMediaIcon = (type) => {
    switch (type) {
      case 'video': return <Play className="w-6 h-6" />;
      case 'audio': return <Volume2 className="w-6 h-6" />;
      default: return <FileText className="w-6 h-6" />;
    }
  };

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-12">
          Investigation Projects
        </h2>
        
        <div className="max-w-6xl mx-auto">
          {/* Navigation */}
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={prevProject}
              className="flex items-center px-4 py-2 glass-card hover:bg-cyan-500/10 transition-all duration-300"
              disabled={projects.length <= 1}
            >
              <ChevronLeft className="w-5 h-5 mr-2 text-cyan-400" />
              <span className="text-cyan-300">Previous</span>
            </button>
            
            <div className="flex items-center space-x-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentProject(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentProject 
                      ? 'bg-cyan-400 shadow-lg shadow-cyan-400/50' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextProject}
              className="flex items-center px-4 py-2 glass-card hover:bg-cyan-500/10 transition-all duration-300"
              disabled={projects.length <= 1}
            >
              <span className="text-cyan-300">Next</span>
              <ChevronRight className="w-5 h-5 ml-2 text-cyan-400" />
            </button>
          </div>

          {/* Project Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Media */}
            <div className="glass-card p-6">
              <h3 className="text-2xl font-bold text-cyan-300 mb-4 flex items-center">
                {getMediaIcon(project.media.type)}
                <span className="ml-3">{project.title}</span>
              </h3>
              
              <div 
                className="relative group cursor-pointer rounded-lg overflow-hidden bg-gray-900/50 aspect-video flex items-center justify-center border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300"
                onClick={() => onEvidenceClick(project.media.url, project.title)}
              >
                {project.media.type === 'image' ? (
                  <img
                    src={project.media.url}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="text-center">
                    {getMediaIcon(project.media.type)}
                    <p className="mt-2 text-cyan-300">Click to view {project.media.type}</p>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white font-medium">View {project.media.type}</span>
                </div>
              </div>
              
              <p className="text-gray-300 mt-4 leading-relaxed">{project.description}</p>
            </div>

            {/* Protocols & Logs */}
            <div className="space-y-6">
              {/* Protocols */}
              <div className="glass-card p-6">
                <h4 className="text-xl font-semibold text-purple-400 mb-4 flex items-center">
                  <FileText className="mr-2 w-5 h-5" />
                  Protocols
                </h4>
                <ul className="space-y-3">
                  {project.protocols.map((protocol, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm leading-relaxed">{protocol}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Logs */}
              <div className="glass-card p-6">
                <h4 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center">
                  <Clock className="mr-2 w-5 h-5" />
                  Activity Logs
                </h4>
                <ul className="space-y-3">
                  {project.logs.map((log, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm leading-relaxed font-mono">{log}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}