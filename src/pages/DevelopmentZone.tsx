import { useState, useEffect } from 'react';
import { 
  Code, 
  Github, 
  ExternalLink, 
  Terminal, 
  Database, 
  Cpu, 
  Zap, 
  Activity, 
  GitBranch,
  Play,
  RotateCcw,
  Settings,
  Monitor,
  Server,
  Layers,
  Globe,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';

const DevelopmentZone = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<'projects' | 'skills' | 'editor'>('projects');
  const [isCompiling, setIsCompiling] = useState(false);
  const [systemStatus, setSystemStatus] = useState({ cpu: 23, memory: 67, disk: 45 });
  const [codeOutput, setCodeOutput] = useState('');

  const projects = [
    {
      id: 'carehive',
      title: 'CareHive Counseling App',
      description: 'Full-stack counseling platform with real-time chat, video sessions, and AI-powered mood tracking',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'WebRTC'],
      status: 'production',
      completion: 95,
      color: 'from-blue-500 to-cyan-500',
      lines: 15420,
      commits: 247,
      issues: 3,
      stars: 42
    },
    {
      id: 'movemate',
      title: 'MoveMate Logistics Platform',
      description: 'Angular-based logistics solution with real-time route optimization and fleet management',
      tech: ['Angular', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Redis'],
      status: 'development',
      completion: 78,
      color: 'from-green-500 to-emerald-500',
      lines: 23150,
      commits: 189,
      issues: 12,
      stars: 28
    },
    {
      id: 'mobile-commerce',
      title: 'Mobile Data eCommerce App',
      description: 'React Native eCommerce platform with payment integration and inventory management',
      tech: ['React Native', 'Expo', 'Stripe', 'Firebase', 'Redux'],
      status: 'production',
      completion: 100,
      color: 'from-purple-500 to-pink-500',
      lines: 18960,
      commits: 312,
      issues: 1,
      stars: 67
    },
    {
      id: 'ai-business-card',
      title: 'Digital Business Card with AI',
      description: 'AI-powered networking tool with smart contact management and automated follow-ups',
      tech: ['React', 'OpenAI API', 'Node.js', 'MongoDB', 'TensorFlow'],
      status: 'beta',
      completion: 85,
      color: 'from-orange-500 to-red-500',
      lines: 12340,
      commits: 156,
      issues: 7,
      stars: 35
    }
  ];

  const skills = [
    { 
      category: 'Frontend Development', 
      items: [
        { name: 'Angular', level: 92, color: 'from-red-500 to-red-600' },
        { name: 'React', level: 88, color: 'from-blue-500 to-blue-600' },
        { name: 'TypeScript', level: 90, color: 'from-blue-400 to-blue-500' },
        { name: 'Tailwind CSS', level: 95, color: 'from-cyan-500 to-cyan-600' },
        { name: 'Vite', level: 85, color: 'from-purple-500 to-purple-600' }
      ]
    },
    { 
      category: 'Backend Development', 
      items: [
        { name: 'Node.js', level: 87, color: 'from-green-500 to-green-600' },
        { name: 'Express', level: 89, color: 'from-gray-500 to-gray-600' },
        { name: 'MongoDB', level: 82, color: 'from-green-400 to-green-500' },
        { name: 'Java', level: 78, color: 'from-orange-500 to-orange-600' },
        { name: 'Spring Boot', level: 75, color: 'from-green-600 to-green-700' }
      ]
    },
    { 
      category: 'DevOps & Tools', 
      items: [
        { name: 'Git', level: 93, color: 'from-orange-400 to-orange-500' },
        { name: 'Docker', level: 80, color: 'from-blue-400 to-blue-500' },
        { name: 'AWS', level: 76, color: 'from-yellow-500 to-orange-500' },
        { name: 'Postman', level: 91, color: 'from-orange-500 to-red-500' },
        { name: 'VS Code', level: 96, color: 'from-blue-500 to-blue-600' }
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'production': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'development': return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'beta': return <AlertCircle className="w-4 h-4 text-orange-400" />;
      default: return <Activity className="w-4 h-4 text-blue-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'production': return 'from-green-500 to-emerald-500';
      case 'development': return 'from-yellow-500 to-orange-500';
      case 'beta': return 'from-orange-500 to-red-500';
      default: return 'from-blue-500 to-cyan-500';
    }
  };

  // Simulate compilation
  const handleCompile = () => {
    setIsCompiling(true);
    setCodeOutput('');
    
    const messages = [
      'Initializing compilation...',
      'Resolving dependencies...',
      'Transpiling TypeScript...',
      'Bundling assets...',
      'Optimizing build...',
      '✅ Build completed successfully!'
    ];

    messages.forEach((message, index) => {
      setTimeout(() => {
        setCodeOutput(prev => prev + (prev ? '\n' : '') + `[${new Date().toLocaleTimeString()}] ${message}`);
        if (index === messages.length - 1) {
          setIsCompiling(false);
        }
      }, (index + 1) * 800);
    });
  };

  // Update system status
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStatus({
        cpu: Math.floor(Math.random() * 30) + 15,
        memory: Math.floor(Math.random() * 20) + 60,
        disk: Math.floor(Math.random() * 10) + 40
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 pt-20 md:pt-6 p-6 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Development Zone
            </h1>
            <p className="text-slate-300 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-green-400" />
              Code Editor & Project Showcase
            </p>
          </div>
          
          {/* System Status */}
          <div className="hidden md:flex items-center gap-4 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-slate-300">CPU: {systemStatus.cpu}%</span>
            </div>
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-slate-300">RAM: {systemStatus.memory}%</span>
            </div>
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-orange-400" />
              <span className="text-xs text-slate-300">Disk: {systemStatus.disk}%</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mt-6">
          {[
            { id: 'projects', label: 'Projects', icon: <GitBranch className="w-4 h-4" /> },
            { id: 'skills', label: 'Skills', icon: <Zap className="w-4 h-4" /> },
            { id: 'editor', label: 'Code Editor', icon: <Code className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'projects' | 'skills' | 'editor')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-400'
                  : 'bg-slate-800/50 border border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {tab.icon}
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 overflow-y-auto scrollbar-thin scrollbar-track-slate-800 scrollbar-thumb-slate-600">
        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-600/50 p-6 hover:border-slate-500/50 transition-all duration-300 group relative overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Background Pattern */}
                  <div 
                    className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20.5V18H0v-2h20v2.5zm0 1.5v2.5h20V22H20z'/%3E%3C/g%3E%3C/svg%3E")`
                    }}
                  />

                  {/* Header */}
                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(project.status)}
                        <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getStatusColor(project.status)} text-white`}>
                          {project.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-400">{project.completion}%</div>
                      <div className="text-xs text-slate-400">Complete</div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-700/50 rounded-full h-2 mb-4 relative z-10">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${project.color} transition-all duration-1000`}
                      style={{ width: `${project.completion}%` }}
                    />
                  </div>

                  <p className="text-slate-300 mb-4 relative z-10">{project.description}</p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-slate-700/50 rounded text-xs text-slate-300 border border-slate-600/50 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Stats */}
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Code className="w-3 h-3" />
                        {project.lines.toLocaleString()} lines
                      </span>
                      <span className="flex items-center gap-1">
                        <GitBranch className="w-3 h-3" />
                        {project.commits} commits
                      </span>
                      <span className="flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {project.issues} issues
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <span className="text-xs">{project.stars}</span>
                      <span className="text-xs">⭐</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 relative z-10">
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200 group">
                      <Github className="w-4 h-4" />
                      <span className="text-sm">View Code</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-lg text-white transition-all duration-200 group">
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm">Live Demo</span>
                    </button>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -skew-x-12 translate-x-full group-hover:translate-x-0" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="space-y-8">
            {skills.map((skillGroup, groupIndex) => (
              <div key={skillGroup.category} className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="w-5 h-5 text-green-400" />
                  <h2 className="text-2xl font-bold text-white">{skillGroup.category}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {skillGroup.items.map((skill, index) => (
                    <div
                      key={skill.name}
                      className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-4 hover:border-slate-500/50 transition-all duration-300"
                      style={{ animationDelay: `${(groupIndex * 5 + index) * 50}ms` }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-white font-medium">{skill.name}</span>
                        <span className="text-sm text-slate-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-2 mb-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000`}
                          style={{ 
                            width: `${skill.level}%`,
                            animationDelay: `${(groupIndex * 5 + index) * 100}ms`
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Beginner</span>
                        <span>Expert</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Code Editor Tab */}
        {activeTab === 'editor' && (
          <div className="space-y-6">
            {/* Editor Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Monitor className="w-6 h-6 text-green-400" />
                Interactive Code Editor
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCompile}
                  disabled={isCompiling}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-slate-500 disabled:to-slate-600 rounded-lg text-white transition-all duration-200"
                >
                  {isCompiling ? <RotateCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  <span className="text-sm">{isCompiling ? 'Compiling...' : 'Compile & Run'}</span>
                </button>
                <button className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Code Editor */}
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600/50 overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-slate-700/50 bg-slate-800/30">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-slate-400 text-sm font-mono">portfolio.tsx</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Globe className="w-3 h-3" />
                    <span>TypeScript</span>
                  </div>
                </div>
                <div className="p-4 font-mono text-sm leading-relaxed">
                  <div className="text-slate-500 mb-2">{'1 | '}<span className="text-green-400">{'// Interactive portfolio showcase'}</span></div>
                  <div className="text-slate-500 mb-2">{'2 | '}<span className="text-blue-400">{'import'}</span> <span className="text-cyan-400">{'{ useState, useEffect }'}</span> <span className="text-blue-400">{'from'}</span> <span className="text-orange-400">{'&#39;react&#39;'}</span><span className="text-slate-300">{';'}</span></div>
                  <div className="text-slate-500 mb-2">{'3 |'}</div>
                  <div className="text-slate-500 mb-2">{'4 | '}<span className="text-blue-400">{'interface'}</span> <span className="text-yellow-400">{'Developer'}</span> <span className="text-slate-300">{'{'}</span></div>
                  <div className="text-slate-500 mb-2">{'5 |   '}<span className="text-cyan-400">{'name'}</span><span className="text-slate-300">{':'}</span> <span className="text-blue-400">{'string'}</span><span className="text-slate-300">{';'}</span></div>
                  <div className="text-slate-500 mb-2">6 |   <span className="text-cyan-400">skills</span><span className="text-slate-300">:</span> <span className="text-blue-400">string</span><span className="text-slate-300">[];</span></div>
                  <div className="text-slate-500 mb-2">7 |   <span className="text-cyan-400">experience</span><span className="text-slate-300">:</span> <span className="text-blue-400">number</span><span className="text-slate-300">;</span></div>
                  <div className="text-slate-500 mb-2">8 | <span className="text-slate-300">{'}'}</span></div>
                  <div className="text-slate-500 mb-2">9 |</div>
                  <div className="text-slate-500 mb-2">10| <span className="text-blue-400">const</span> <span className="text-yellow-400">portfolio</span><span className="text-slate-300">:</span> <span className="text-yellow-400">Developer</span> <span className="text-slate-300">=</span> <span className="text-slate-300">{'{'}</span></div>
                  <div className="text-slate-500 mb-2">11|   <span className="text-cyan-400">name</span><span className="text-slate-300">:</span> <span className="text-orange-400">&apos;David Quaye&apos;</span><span className="text-slate-300">,</span></div>
                  <div className="text-slate-500 mb-2">12|   <span className="text-cyan-400">skills</span><span className="text-slate-300">:</span> <span className="text-slate-300">[</span><span className="text-orange-400">&apos;Angular&apos;</span><span className="text-slate-300">,</span> <span className="text-orange-400">&apos;React&apos;</span><span className="text-slate-300">,</span> <span className="text-orange-400">&apos;TypeScript&apos;</span><span className="text-slate-300">],</span></div>
                  <div className="text-slate-500 mb-2">13|   <span className="text-cyan-400">experience</span><span className="text-slate-300">:</span> <span className="text-purple-400">3</span></div>
                  <div className="text-slate-500 mb-2">14| <span className="text-slate-300">{'};'}</span></div>
                  <div className="text-slate-500">15| <span className="animate-pulse">|</span></div>
                </div>
              </div>

              {/* Output Console */}
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600/50 overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-slate-700/50 bg-slate-800/30">
                  <div className="flex items-center gap-3">
                    <Terminal className="w-4 h-4 text-green-400" />
                    <span className="text-slate-400 text-sm font-mono">Console Output</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-xs text-green-400">READY</span>
                  </div>
                </div>
                <div className="p-4 font-mono text-sm min-h-[300px] bg-black/20">
                  {codeOutput ? (
                    <div className="text-green-400 whitespace-pre-line">
                      {codeOutput}
                    </div>
                  ) : (
                    <div className="text-slate-500">
                      <div>Welcome to the Interactive Code Editor</div>
                      <div>Click &quot;Compile & Run&quot; to execute the code</div>
                      <div className="mt-4 text-slate-600">
                        System ready for compilation...
                      </div>
                    </div>
                  )}
                  <div className="mt-2 text-green-400">
                    <span className="animate-pulse">$ </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DevelopmentZone;