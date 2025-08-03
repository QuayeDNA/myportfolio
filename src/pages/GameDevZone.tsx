import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { 
  Gamepad2, 
  Play, 
  Pause, 
  RotateCcw, 
  Settings, 
  Zap, 
  Cpu, 
  Activity, 
  Target, 
  Award, 
  Code, 
  Eye, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Layers
} from 'lucide-react';

// Browser APIs are available in DOM environment

interface GameProject {
  id: string;
  title: string;
  description: string;
  platform: string;
  tech: string[];
  status: 'live' | 'development' | 'beta';
  color: string;
  playable: boolean;
  metrics: {
    fps: number;
    players: number;
    rating: number;
  };
  scene: 'space' | 'forest' | 'city' | 'abstract';
}

interface GameSkill {
  name: string;
  level: number;
  color: string;
  category: string;
}

const GameDevZone = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<'projects' | 'engine' | 'demo' | 'skills'>('projects');
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [systemMetrics, setSystemMetrics] = useState({ fps: 60, memory: 45, gpu: 78 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [engineStatus, setEngineStatus] = useState<'idle' | 'loading' | 'running' | 'error'>('idle');
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationRef = useRef<number | null>(null);

  const gameProjects: GameProject[] = [
    {
      id: 'falling-objects',
      title: 'Falling Object Game (Quetzalint)',
      description: 'Interactive falling object game with physics simulation and particle effects',
      platform: 'Mobile',
      tech: ['Quetzalint', 'Kotlin', 'Android', 'OpenGL'],
      status: 'live',
      color: 'from-blue-500 to-cyan-500',
      playable: true,
      metrics: { fps: 60, players: 1250, rating: 4.8 },
      scene: 'space'
    },
    {
      id: 'react-native-game',
      title: 'React Native Game Prototype',
      description: 'Cross-platform mobile game with real-time multiplayer and 3D graphics',
      platform: 'Mobile',
      tech: ['React Native', 'Expo', 'Three.js', 'WebGL'],
      status: 'development',
      color: 'from-green-500 to-emerald-500',
      playable: false,
      metrics: { fps: 45, players: 0, rating: 0 },
      scene: 'forest'
    },
    {
      id: 'web-puzzle',
      title: 'Web-based Puzzle Game',
      description: 'Browser-based puzzle game with advanced AI and procedural generation',
      platform: 'Web',
      tech: ['React', 'Canvas API', 'TypeScript', 'WebGL'],
      status: 'live',
      color: 'from-purple-500 to-pink-500',
      playable: true,
      metrics: { fps: 120, players: 890, rating: 4.6 },
      scene: 'abstract'
    },
    {
      id: '3d-character',
      title: '3D Character Demo',
      description: 'Interactive 3D character with advanced animations and physics',
      platform: 'Web',
      tech: ['Three.js', 'React', 'WebGL', 'Blender'],
      status: 'beta',
      color: 'from-orange-500 to-red-500',
      playable: true,
      metrics: { fps: 90, players: 320, rating: 4.9 },
      scene: 'city'
    }
  ];

  const gameSkills: GameSkill[] = [
    { name: 'Quetzalint', level: 85, color: 'from-blue-500 to-cyan-500', category: 'Game Engines' },
    { name: 'Unity', level: 70, color: 'from-green-500 to-emerald-500', category: 'Game Engines' },
    { name: 'Three.js', level: 90, color: 'from-purple-500 to-pink-500', category: 'Web Graphics' },
    { name: 'Kotlin', level: 88, color: 'from-orange-500 to-red-500', category: 'Programming' },
    { name: 'WebGL', level: 75, color: 'from-blue-400 to-blue-600', category: 'Graphics' },
    { name: 'React Native', level: 82, color: 'from-green-400 to-green-600', category: 'Mobile' },
    { name: 'Canvas API', level: 95, color: 'from-purple-400 to-purple-600', category: 'Web Graphics' },
    { name: 'Game Physics', level: 78, color: 'from-orange-400 to-orange-600', category: 'Game Systems' }
  ];

  // Initialize Three.js scene
  const initThreeJS = useCallback(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true, 
      antialias: true 
    });

    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setClearColor(0x000000, 0);

    // Create particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 1000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20;
      positions[i + 1] = (Math.random() - 0.5) * 20;
      positions[i + 2] = (Math.random() - 0.5) * 20;

      colors[i] = Math.random() * 0.5 + 0.5;
      colors[i + 1] = Math.random() * 0.5 + 0.5;
      colors[i + 2] = Math.random() * 0.5 + 0.5;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    camera.position.z = 5;

    sceneRef.current = scene;
    rendererRef.current = renderer;

    // Animation loop
    const animate = () => {
      if (isPlaying) {
        particles.rotation.x += 0.001;
        particles.rotation.y += 0.002;
      }
      
      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (rendererRef.current && canvasRef.current) {
        const width = canvasRef.current.clientWidth;
        const height = canvasRef.current.clientHeight;
        rendererRef.current.setSize(width, height);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Initialize Three.js
  useEffect(() => {
    const cleanup = initThreeJS();
    return cleanup;
  }, [initThreeJS]);

  // Simulate system metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics({
        fps: Math.floor(Math.random() * 30) + 45,
        memory: Math.floor(Math.random() * 20) + 40,
        gpu: Math.floor(Math.random() * 15) + 70
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'live': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'development': return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'beta': return <AlertCircle className="w-4 h-4 text-orange-400" />;
      default: return <Activity className="w-4 h-4 text-blue-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'from-green-500 to-emerald-500';
      case 'development': return 'from-yellow-500 to-orange-500';
      case 'beta': return 'from-orange-500 to-red-500';
      default: return 'from-blue-500 to-cyan-500';
    }
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    setEngineStatus(isPlaying ? 'idle' : 'running');
  };

  const handleProjectSelect = (projectId: string) => {
    setSelectedProject(selectedProject === projectId ? null : projectId);
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Header */}
      <div className="flex-shrink-0 pt-20 md:pt-6 p-6 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              Game Development Zone
            </h1>
            <p className="text-slate-300 flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-orange-400" />
              Interactive Games & 3D Experiences
            </p>
          </div>
          
          {/* System Status */}
          <div className="hidden md:flex items-center gap-4 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-600 p-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-orange-400" />
              <span className="text-xs text-slate-300">FPS: {systemMetrics.fps}</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-slate-300">GPU: {systemMetrics.gpu}%</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-green-400" />
              <span className="text-xs text-slate-300">MEM: {systemMetrics.memory}%</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mt-6">
          {[
            { id: 'projects', label: 'Projects', icon: <Award className="w-4 h-4" /> },
            { id: 'engine', label: 'Game Engine', icon: <Code className="w-4 h-4" /> },
            { id: 'demo', label: '3D Demo', icon: <Eye className="w-4 h-4" /> },
            { id: 'skills', label: 'Skills', icon: <Zap className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 text-orange-400'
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
        <AnimatePresence mode="wait">
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {gameProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    className="group relative bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-600/50 p-6 hover:border-slate-500/50 transition-all duration-300 overflow-hidden"
                    style={{ animationDelay: `${index * 100}ms` }}
                    whileHover={{ scale: 1.02 }}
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
                        <div className="text-2xl font-bold text-orange-400">{project.metrics.fps}</div>
                        <div className="text-xs text-slate-400">FPS</div>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-4 relative z-10">{project.description}</p>

                    {/* Platform & Tech */}
                    <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                      <span className="px-2 py-1 bg-slate-700/50 rounded text-xs text-slate-300 border border-slate-600/50">
                        {project.platform}
                      </span>
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-slate-700/30 rounded text-xs text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-slate-800/50 rounded-lg relative z-10">
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">{project.metrics.players}</div>
                        <div className="text-xs text-slate-400">Players</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">{project.metrics.rating}★</div>
                        <div className="text-xs text-slate-400">Rating</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-white">{project.metrics.fps}</div>
                        <div className="text-xs text-slate-400">FPS</div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 relative z-10">
                      {project.playable ? (
                        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-lg text-white transition-all duration-200 group/btn">
                          <Play className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                          <span>Play Demo</span>
                        </button>
                      ) : (
                        <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200 group/btn">
                          <Code className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                          <span>View Code</span>
                        </button>
                      )}
                      <button 
                        className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200 group/btn"
                        onClick={() => handleProjectSelect(project.id)}
                      >
                        <Eye className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                        <span>Details</span>
                      </button>
                    </div>

                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -skew-x-12 translate-x-full group-hover:translate-x-0" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'engine' && (
            <motion.div
              key="engine"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Game Engine Interface */}
              <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Code className="w-5 h-5 text-orange-400" />
                    Game Engine Interface
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePlayToggle}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                        isPlaying 
                          ? 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white'
                          : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white'
                      }`}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span className="text-sm">{isPlaying ? 'Stop' : 'Play'}</span>
                    </button>
                    <button className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                      <Settings className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-slate-700/30 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-blue-400" />
                      Scene Hierarchy
                    </h3>
                    <div className="text-slate-300 text-sm space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span>📁 Main Camera</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span>📁 Player</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span>📁 Environment</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        <span>📁 UI Elements</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-700/30 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                      <Settings className="w-4 h-4 text-green-400" />
                      Inspector
                    </h3>
                    <div className="text-slate-300 text-sm space-y-2">
                      <div>Transform: (0, 0, 0)</div>
                      <div>Rotation: (0, 0, 0)</div>
                      <div>Scale: (1, 1, 1)</div>
                      <div className="text-orange-400">Status: {engineStatus}</div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-700/30 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-purple-400" />
                      Console
                    </h3>
                    <div className="text-slate-300 text-sm space-y-2">
                      <div className="text-green-400">✓ Game initialized</div>
                      <div className="text-blue-400">ℹ Loading assets...</div>
                      <div className="text-yellow-400">⚠ Performance warning</div>
                      <div className="text-orange-400">⚡ FPS: {systemMetrics.fps}</div>
                    </div>
                  </div>
                </div>

                {/* Engine Status */}
                <div className="bg-slate-700/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-semibold">Engine Status</h3>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        engineStatus === 'running' ? 'bg-green-400' : 
                        engineStatus === 'loading' ? 'bg-yellow-400' : 
                        engineStatus === 'error' ? 'bg-red-400' : 'bg-slate-400'
                      } animate-pulse`}></div>
                      <span className="text-sm text-slate-300 capitalize">{engineStatus}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{systemMetrics.fps}</div>
                      <div className="text-xs text-slate-400">FPS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">{systemMetrics.memory}%</div>
                      <div className="text-xs text-slate-400">Memory</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">{systemMetrics.gpu}%</div>
                      <div className="text-xs text-slate-400">GPU</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'demo' && (
            <motion.div
              key="demo"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* 3D Demo Canvas */}
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600/50 overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-slate-700/50 bg-slate-800/30">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-slate-400 text-sm font-mono">3D Scene Viewer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setIsFullscreen(!isFullscreen)}
                      className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200"
                    >
                      {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                
                <div className="relative">
                  <canvas
                    ref={canvasRef}
                    className={`w-full ${isFullscreen ? 'h-screen' : 'h-96'} cursor-pointer`}
                    style={{ 
                      background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%)'
                    }}
                  />
                  
                  {/* Overlay Controls */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <button
                      onClick={handlePlayToggle}
                      className={`p-3 rounded-lg transition-all duration-200 ${
                        isPlaying 
                          ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white'
                          : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                      }`}
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <button className="p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                      <RotateCcw className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Scene Info */}
                  <div className="absolute top-4 right-4 bg-slate-800/80 backdrop-blur-sm rounded-lg p-3 border border-slate-600/50">
                    <div className="text-sm text-slate-300">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span>Live Scene</span>
                      </div>
                      <div className="text-xs text-slate-400 space-y-1">
                        <div>Particles: 1,000</div>
                        <div>FPS: {systemMetrics.fps}</div>
                        <div>Status: {isPlaying ? 'Playing' : 'Paused'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gameSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-4 hover:border-slate-500/50 transition-all duration-300"
                    style={{ animationDelay: `${index * 50}ms` }}
                    whileHover={{ scale: 1.02 }}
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
                          animationDelay: `${index * 100}ms`
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Beginner</span>
                      <span className="text-xs text-slate-500">{skill.category}</span>
                      <span>Expert</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GameDevZone; 