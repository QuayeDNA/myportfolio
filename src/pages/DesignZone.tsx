import { useState } from 'react';
import { 
  Palette, 
  Layers, 
  Eye, 
  Grid3X3, 
  Zap, 
  Square, 
  Image,
  Paintbrush,
  Monitor,
  Smartphone,
  Figma,
  Play,
  ExternalLink,
  Award,
  Clock,
  Users
} from 'lucide-react';

const DesignZone = () => {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<'purple' | 'blue' | 'green' | 'orange'>('purple');

  const themeColors: Record<string, string> = {
    purple: 'from-purple-500 to-pink-500',
    blue: 'from-blue-500 to-cyan-500',
    green: 'from-green-500 to-emerald-500',
    orange: 'from-orange-500 to-red-500'
  };

  const designProjects = [
    {
      id: 1,
      title: 'CareHive Healthcare Platform',
      description: 'Complete healthcare platform design with patient management, telemedicine, and data visualization',
      category: 'UI/UX Design',
      type: 'Web Application',
      duration: '3 months',
      team: '4 designers',
      tools: ['Figma', 'Illustrator', 'Protopie', 'Principle'],
      features: ['Patient Dashboard', 'Telemedicine Interface', 'Data Analytics', 'Mobile App'],
      color: 'from-blue-500 to-cyan-500',
      icon: <Monitor className="w-5 h-5" />,
      status: 'Live',
      metrics: { users: '50K+', satisfaction: '98%', efficiency: '40%' }
    },
    {
      id: 2,
      title: 'MoveMate Logistics Mobile',
      description: 'End-to-end logistics mobile application with real-time tracking and fleet management',
      category: 'Mobile Design',
      type: 'iOS & Android',
      duration: '4 months',
      team: '3 designers',
      tools: ['Figma', 'Adobe XD', 'Sketch', 'InVision'],
      features: ['Real-time Tracking', 'Fleet Management', 'Route Optimization', 'Driver Portal'],
      color: 'from-green-500 to-emerald-500',
      icon: <Smartphone className="w-5 h-5" />,
      status: 'Beta',
      metrics: { downloads: '25K+', rating: '4.8★', retention: '85%' }
    },
    {
      id: 3,
      title: 'NeuraLink Brand Identity',
      description: 'Futuristic brand identity system for AI startup including logo, guidelines, and digital assets',
      category: 'Brand Design',
      type: 'Brand Identity',
      duration: '2 months',
      team: '2 designers',
      tools: ['Illustrator', 'Photoshop', 'After Effects', 'Cinema 4D'],
      features: ['Logo System', 'Brand Guidelines', 'Motion Graphics', 'Print Materials'],
      color: 'from-purple-500 to-pink-500',
      icon: <Zap className="w-5 h-5" />,
      status: 'Launched',
      metrics: { recognition: '300%', engagement: '125%', conversion: '60%' }
    },
    {
      id: 4,
      title: 'Quantum Commerce Platform',
      description: 'Next-generation eCommerce platform with AR try-on and AI-powered recommendations',
      category: 'Product Design',
      type: 'E-commerce Platform',
      duration: '6 months',
      team: '5 designers',
      tools: ['Figma', 'Principle', 'Framer', 'Blender'],
      features: ['AR Try-on', 'AI Recommendations', 'Social Shopping', 'Analytics Dashboard'],
      color: 'from-orange-500 to-red-500',
      icon: <Square className="w-5 h-5" />,
      status: 'Development',
      metrics: { conversion: '180%', engagement: '250%', retention: '70%' }
    }
  ];

  const designTools = [
    { 
      name: 'Figma', 
      icon: <Figma className="w-6 h-6" />, 
      description: 'UI/UX Design & Prototyping', 
      color: 'from-purple-500 to-pink-500',
      expertise: 95
    },
    { 
      name: 'Adobe Suite', 
      icon: <Image className="w-6 h-6" />, 
      description: 'Creative Design & Graphics', 
      color: 'from-blue-500 to-cyan-500',
      expertise: 90
    },
    { 
      name: 'Prototyping', 
      icon: <Play className="w-6 h-6" />, 
      description: 'Interactive Prototypes', 
      color: 'from-green-500 to-emerald-500',
      expertise: 85
    },
    { 
      name: 'Motion Design', 
      icon: <Zap className="w-6 h-6" />, 
      description: 'Animation & Micro-interactions', 
      color: 'from-orange-500 to-red-500',
      expertise: 80
    }
  ];

  const colorPalettes = [
    { name: 'Command', color: 'bg-blue-500', key: 'blue' },
    { name: 'Success', color: 'bg-green-500', key: 'green' },
    { name: 'Warning', color: 'bg-orange-500', key: 'orange' },
    { name: 'Creative', color: 'bg-purple-500', key: 'purple' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      {/* Scanning Line Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute h-px w-full bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-pulse" style={{
          top: '20%',
          animationDuration: '3s'
        }}></div>
      </div>

      <div className="relative z-10 h-screen flex flex-col">
        {/* Enhanced Header */}
        <div className="flex-shrink-0 p-4 md:p-6 border-b border-slate-700/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto text-center">
            {/* Terminal-style header */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-slate-400 text-sm font-mono">design_portfolio.exe</span>
            </div>
            
            <h1 className={`text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r ${themeColors[selectedTheme]} bg-clip-text text-transparent`}>
              Design Command Center
            </h1>
            <p className="text-slate-300 text-sm md:text-lg max-w-2xl mx-auto">
              Futuristic interface design • Brand identity • User experience architecture
            </p>
            
            {/* Status indicators */}
            <div className="flex items-center justify-center gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-slate-400">System Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span className="text-slate-400">4 Projects Online</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
                <span className="text-slate-400">Portfolio Updated</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Theme Control Panel */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Palette className={`w-5 h-5 bg-gradient-to-r ${themeColors[selectedTheme]} bg-clip-text`} />
                <h2 className="text-xl font-bold">Interface Control Panel</h2>
              </div>
              <p className="text-slate-400 mb-6">Customize the command center theme</p>
              
                             <div className="grid grid-cols-4 gap-4">
                 {colorPalettes.map((palette, _index) => (
                   <button
                     key={palette.key}
                     onClick={() => setSelectedTheme(palette.key as 'purple' | 'blue' | 'green' | 'orange')}
                    className={`relative group p-4 rounded-lg border transition-all duration-300 ${
                      selectedTheme === palette.key 
                        ? `border-${palette.key}-500 bg-${palette.key}-500/10` 
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-lg ${palette.color} mx-auto mb-2 group-hover:scale-110 transition-transform duration-200`}></div>
                    <span className="text-sm text-slate-300">{palette.name}</span>
                    {selectedTheme === palette.key && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Design Tools Expertise */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
              <div className="flex items-center gap-3 mb-6">
                <Layers className={`w-5 h-5 text-purple-400`} />
                <h2 className="text-xl font-bold">Design Arsenal</h2>
              </div>
              
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                 {designTools.map((tool, _index) => (
                  <div
                    key={tool.name}
                    className="group relative bg-slate-700/30 rounded-lg border border-slate-600/50 p-4 hover:border-slate-500/50 transition-all duration-300 hover:scale-105"
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center mb-3 group-hover:rotate-6 transition-transform duration-300`}>
                      {tool.icon}
                    </div>
                    <h3 className="text-white font-semibold mb-1">{tool.name}</h3>
                    <p className="text-slate-400 text-sm mb-3">{tool.description}</p>
                    
                    {/* Expertise Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Expertise</span>
                        <span className="text-slate-300">{tool.expertise}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className={`h-2 bg-gradient-to-r ${tool.color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${tool.expertise}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Portfolio Grid */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Grid3X3 className="w-5 h-5 text-purple-400" />
                  <h2 className="text-xl font-bold">Design Portfolio</h2>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Award className="w-4 h-4" />
                  <span>4 Featured Projects</span>
                </div>
              </div>

                             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 {designProjects.map((project, _index) => (
                  <div
                    key={project.id}
                    className="group relative bg-slate-700/30 rounded-lg border border-slate-600/50 p-6 hover:border-slate-500/50 transition-all duration-300 hover:scale-[1.02] overflow-hidden"
                  >
                    {/* Scanning effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${project.color}`}>
                          {project.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300">
                            {project.title}
                          </h3>
                          <p className="text-sm text-slate-400">{project.type}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.color} text-white`}>
                          {project.status}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-slate-400">
                          <Clock className="w-3 h-3" />
                          {project.duration}
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-4">{project.description}</p>

                    {/* Project Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-slate-800/50 rounded-lg">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-lg font-bold text-white">{value}</div>
                          <div className="text-xs text-slate-400 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-2 py-1 bg-slate-800/50 rounded text-xs text-slate-300 border border-slate-600/50"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Tools */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-1 bg-slate-700/50 rounded text-xs text-slate-400"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button 
                        className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200 group/btn"
                        onClick={() => setActiveProject(activeProject === project.id ? null : project.id)}
                      >
                        <Eye className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                        <span>View Details</span>
                      </button>
                      <button className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${project.color} hover:opacity-90 rounded-lg text-white transition-all duration-200 group/btn`}>
                        <ExternalLink className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                        <span>Live Demo</span>
                      </button>
                    </div>

                    {/* Expanded Details */}
                    {activeProject === project.id && (
                      <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-slate-600/50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-sm font-semibold text-white mb-2">Project Details</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-300">Team: {project.team}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-slate-400" />
                                <span className="text-slate-300">Duration: {project.duration}</span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-white mb-2">Key Features</h4>
                            <div className="space-y-1">
                              {project.features.map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                                  <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                                  {feature}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Design Showcase */}
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
              <div className="flex items-center gap-3 mb-6">
                <Paintbrush className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-bold">Design Philosophy</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-slate-700/30 rounded-lg border border-slate-600/50">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Eye className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">User-Centered</h3>
                  <p className="text-slate-400 text-sm">Every design decision is backed by user research and testing to ensure optimal experience.</p>
                </div>
                
                <div className="text-center p-6 bg-slate-700/30 rounded-lg border border-slate-600/50">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Performance</h3>
                  <p className="text-slate-400 text-sm">Optimized interfaces that balance beautiful aesthetics with lightning-fast performance.</p>
                </div>
                
                <div className="text-center p-6 bg-slate-700/30 rounded-lg border border-slate-600/50">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Grid3X3 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Systematic</h3>
                  <p className="text-slate-400 text-sm">Consistent design systems that scale seamlessly across platforms and use cases.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(51, 65, 85, 0.3);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #8b5cf6, #ec4899);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #7c3aed, #db2777);
        }
      `}</style>
    </div>
  );
};

export default DesignZone;