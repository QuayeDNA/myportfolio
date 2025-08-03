/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useRef, useCallback } from 'react';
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
  Layers,
  ExternalLink,
  Users,
  TrendingUp,
  Smartphone,
  Monitor,
  Globe,
  GitBranch
} from 'lucide-react';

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
    downloads?: number;
  };
  scene: 'space' | 'forest' | 'city' | 'abstract';
  features: string[];
  repository?: string;
  demo?: string;
}

interface GameSkill {
  name: string;
  level: number;
  color: string;
  category: string;
  icon: string;
}

const GameDevZone = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'engine' | 'demo' | 'skills'>('projects');
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [systemMetrics, setSystemMetrics] = useState({ fps: 60, memory: 45, gpu: 78, drawCalls: 120 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [engineStatus, setEngineStatus] = useState<'idle' | 'loading' | 'running' | 'error'>('idle');
  const [sceneType, setSceneType] = useState<'particles' | 'geometry' | 'advanced'>('particles');
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const animationRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const gameProjects: GameProject[] = [
    {
      id: 'quetzalint-game',
      title: 'Quetzalint Falling Objects',
      description: 'Advanced physics-based falling object game with particle systems, collision detection, and dynamic difficulty scaling',
      platform: 'Mobile',
      tech: ['Quetzalint', 'Kotlin', 'Android Studio', 'OpenGL ES', 'Physics Engine'],
      status: 'live',
      color: 'from-green-500 to-emerald-500',
      playable: true,
      metrics: { fps: 60, players: 2840, rating: 4.8, downloads: 15420 },
      scene: 'space',
      features: ['Physics Simulation', 'Particle Effects', 'Dynamic Difficulty', 'Leaderboards', 'Achievement System'],
      repository: 'https://github.com/yourname/quetzalint-game',
      demo: 'https://demo.yourportfolio.com/quetzalint'
    },
    {
      id: 'react-native-multiplayer',
      title: 'React Native Multiplayer Arena',
      description: 'Real-time multiplayer game with WebSocket integration, 3D graphics, and cross-platform compatibility',
      platform: 'Mobile',
      tech: ['React Native', 'Expo', 'Three.js', 'WebGL', 'Socket.io', 'Node.js'],
      status: 'development',
      color: 'from-blue-500 to-cyan-500',
      playable: false,
      metrics: { fps: 45, players: 0, rating: 0 },
      scene: 'city',
      features: ['Real-time Multiplayer', 'Cross-platform', '3D Graphics', 'Chat System', 'Matchmaking'],
      repository: 'https://github.com/yourname/rn-multiplayer'
    },
    {
      id: 'web-puzzle-engine',
      title: 'WebGL Puzzle Engine',
      description: 'Browser-based puzzle game engine with procedural generation, AI opponents, and advanced shader effects',
      platform: 'Web',
      tech: ['TypeScript', 'WebGL', 'Three.js', 'React', 'WebAssembly', 'GLSL'],
      status: 'live',
      color: 'from-purple-500 to-pink-500',
      playable: true,
      metrics: { fps: 120, players: 1890, rating: 4.6, downloads: 8750 },
      scene: 'abstract',
      features: ['Procedural Generation', 'Custom Shaders', 'AI Opponents', 'Level Editor', 'Mod Support'],
      repository: 'https://github.com/yourname/puzzle-engine',
      demo: 'https://puzzle.yourportfolio.com'
    },
    {
      id: '3d-character-system',
      title: '3D Character Animation System',
      description: 'Advanced 3D character system with skeletal animation, IK constraints, and real-time facial expressions',
      platform: 'Web',
      tech: ['Three.js', 'React', 'WebGL', 'Blender', 'GLTF', 'Animation API'],
      status: 'beta',
      color: 'from-orange-500 to-red-500',
      playable: true,
      metrics: { fps: 90, players: 420, rating: 4.9 },
      scene: 'forest',
      features: ['Skeletal Animation', 'IK System', 'Facial Expressions', 'Motion Capture', 'Real-time Rendering'],
      repository: 'https://github.com/yourname/3d-character',
      demo: 'https://character.yourportfolio.com'
    }
  ];

  const gameSkills: GameSkill[] = [
    { name: 'Quetzalint', level: 90, color: 'from-green-500 to-emerald-500', category: 'Game Engine', icon: '🎮' },
    { name: 'Unity 3D', level: 85, color: 'from-blue-500 to-cyan-500', category: 'Game Engine', icon: '🔷' },
    { name: 'Three.js', level: 95, color: 'from-purple-500 to-pink-500', category: 'Web Graphics', icon: '🌐' },
    { name: 'Kotlin', level: 88, color: 'from-orange-500 to-red-500', category: 'Programming', icon: '📱' },
    { name: 'WebGL/GLSL', level: 82, color: 'from-blue-400 to-blue-600', category: 'Graphics', icon: '🎨' },
    { name: 'React Native', level: 87, color: 'from-green-400 to-green-600', category: 'Mobile Dev', icon: '⚛️' },
    { name: 'Canvas API', level: 93, color: 'from-purple-400 to-purple-600', category: 'Web Graphics', icon: '🖼️' },
    { name: 'Game Physics', level: 80, color: 'from-orange-400 to-orange-600', category: 'Systems', icon: '⚡' },
    { name: 'Blender', level: 75, color: 'from-cyan-400 to-cyan-600', category: '3D Modeling', icon: '🎭' }
  ];

  // Enhanced Three.js scene initialization
  const initThreeJS = useCallback(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75, 
      canvasRef.current.clientWidth / canvasRef.current.clientHeight, 
      0.1, 
      1000
    );
    
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current, 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });

    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Enhanced particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = window.innerWidth < 768 ? 500 : 1500; // Responsive particle count
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Positions
      positions[i] = (Math.random() - 0.5) * 20;
      positions[i + 1] = (Math.random() - 0.5) * 20;
      positions[i + 2] = (Math.random() - 0.5) * 20;

      // Colors with game-themed palette
      const colorVariant = Math.random();
      if (colorVariant < 0.25) {
        colors[i] = 0.2; colors[i + 1] = 0.8; colors[i + 2] = 0.4; // Green
      } else if (colorVariant < 0.5) {
        colors[i] = 0.4; colors[i + 1] = 0.6; colors[i + 2] = 1.0; // Blue
      } else if (colorVariant < 0.75) {
        colors[i] = 0.8; colors[i + 1] = 0.4; colors[i + 2] = 0.9; // Purple
      } else {
        colors[i] = 1.0; colors[i + 1] = 0.5; colors[i + 2] = 0.2; // Orange
      }

      // Velocities
      velocities[i] = (Math.random() - 0.5) * 0.02;
      velocities[i + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i + 2] = (Math.random() - 0.5) * 0.02;
    }

    for (let i = 0; i < particleCount; i++) {
      sizes[i] = Math.random() * 0.1 + 0.05;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Add ambient lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    // Add directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    camera.position.z = 5;

    sceneRef.current = scene;
    rendererRef.current = renderer;
    cameraRef.current = camera;

    // Mouse interaction
    const handleMouseMove = (event: any) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      }
    };

    canvasRef.current.addEventListener('mousemove', handleMouseMove);

    // Enhanced animation loop
    const animate = () => {
      if (isPlaying && particles) {
        particles.rotation.x += 0.001;
        particles.rotation.y += 0.002;
        
        // Mouse interaction
        if (cameraRef.current) {
          cameraRef.current.position.x += (mouseRef.current.x - cameraRef.current.position.x) * 0.02;
          cameraRef.current.position.y += (mouseRef.current.y - cameraRef.current.position.y) * 0.02;
          cameraRef.current.lookAt(scene.position);
        }

        // Animate particle positions
        const positions = particles.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < positions.length; i += 3) {
          positions[i] += velocities[i];
          positions[i + 1] += velocities[i + 1];
          positions[i + 2] += velocities[i + 2];

          // Boundary check
          if (Math.abs(positions[i]) > 10) velocities[i] *= -1;
          if (Math.abs(positions[i + 1]) > 10) velocities[i + 1] *= -1;
          if (Math.abs(positions[i + 2]) > 10) velocities[i + 2] *= -1;
        }
        particles.geometry.attributes.position.needsUpdate = true;
      }
      
      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      canvasRef.current?.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (rendererRef.current && canvasRef.current && cameraRef.current) {
        const width = canvasRef.current.clientWidth;
        const height = canvasRef.current.clientHeight;
        
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(width, height);
        rendererRef.current.setPixelRatio(Math.min(window.devicePixelRatio, 2));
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

  // Enhanced system metrics simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics({
        fps: Math.floor(Math.random() * 30) + 45,
        memory: Math.floor(Math.random() * 20) + 40,
        gpu: Math.floor(Math.random() * 15) + 70,
        drawCalls: Math.floor(Math.random() * 50) + 100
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

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'mobile': return <Smartphone className="w-4 h-4" />;
      case 'web': return <Globe className="w-4 h-4" />;
      case 'desktop': return <Monitor className="w-4 h-4" />;
      default: return <Gamepad2 className="w-4 h-4" />;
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-orange-500/30 to-red-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Scanning Line Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute h-px w-full bg-gradient-to-r from-transparent via-orange-400/50 to-transparent animate-pulse" style={{
          top: '30%',
          animationDuration: '3s'
        }}></div>
        <div className="absolute h-px w-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent animate-pulse" style={{
          top: '70%',
          animationDuration: '4s',
          animationDelay: '1s'
        }}></div>
      </div>

      <div className="relative z-10 h-screen flex flex-col">
        {/* Enhanced Header with Terminal Style */}
        <div className="flex-shrink-0 p-4 md:p-6 border-b border-slate-700/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            {/* Terminal Header */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-slate-400 text-sm font-mono">game_dev_portfolio.exe</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="text-center lg:text-left">
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  Game Development Hub
                </h1>
                <p className="text-slate-300 flex items-center justify-center lg:justify-start gap-2 text-sm md:text-base">
                  <Gamepad2 className="w-4 h-4 text-orange-400" />
                  Interactive Games • 3D Graphics • Game Engines • Mobile Development
                </p>
              </div>
              
              {/* Enhanced System Status */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-3 h-3 text-orange-400" />
                      <span className="text-slate-300">FPS: {systemMetrics.fps}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Activity className="w-3 h-3 text-purple-400" />
                      <span className="text-slate-300">GPU: {systemMetrics.gpu}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="w-3 h-3 text-green-400" />
                      <span className="text-slate-300">MEM: {systemMetrics.memory}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-3 h-3 text-blue-400" />
                      <span className="text-slate-300">DC: {systemMetrics.drawCalls}</span>
                    </div>
                  </div>
                </div>

                {/* Status Indicators */}
                <div className="flex items-center justify-center sm:justify-start gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-slate-400">Engine Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                    <span className="text-slate-400">{gameProjects.length} Projects</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Tab Navigation */}
            <div className="flex flex-wrap gap-2 mt-6">
              {[
                { id: 'projects', label: 'Game Projects', icon: <Award className="w-4 h-4" /> },
                { id: 'engine', label: 'Engine Console', icon: <Code className="w-4 h-4" /> },
                { id: 'demo', label: '3D Playground', icon: <Eye className="w-4 h-4" /> },
                { id: 'skills', label: 'Tech Stack', icon: <Zap className="w-4 h-4" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/50 text-orange-400 shadow-lg shadow-orange-500/20'
                      : 'bg-slate-800/30 border border-slate-600/50 text-slate-300 hover:text-white hover:bg-slate-700/40 hover:border-slate-500/50'
                  }`}
                >
                  {tab.icon}
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {gameProjects.map((project) => (
                    <div
                      key={project.id}
                      className="group relative bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6 hover:border-slate-500/50 transition-all duration-300 hover:scale-[1.02] overflow-hidden"
                    >
                      {/* Scanning Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      
                      {/* Project Header */}
                      <div className="flex items-start justify-between mb-4 relative z-10">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                            {getPlatformIcon(project.platform)}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-orange-400 group-hover:to-red-400 transition-all duration-300">
                              {project.title}
                            </h3>
                            <p className="text-sm text-slate-400">{project.platform}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.color} text-white`}>
                            {project.status.toUpperCase()}
                          </span>
                          <div className="flex items-center gap-1 text-xs text-slate-400">
                            <Activity className="w-3 h-3" />
                            {project.metrics.fps} FPS
                          </div>
                        </div>
                      </div>

                      <p className="text-slate-300 mb-4">{project.description}</p>

                      {/* Project Metrics */}
                      <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-slate-800/50 rounded-lg">
                        <div className="text-center">
                          <div className="text-lg font-bold text-white">{project.metrics.players.toLocaleString()}</div>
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

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-2 relative z-10">
                        {project.playable ? (
                          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-lg text-white transition-all duration-200 group/btn">
                            <Play className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                            <span>Play Demo</span>
                          </button>
                        ) : (
                          <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200 group/btn">
                            <Code className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                            <span>In Development</span>
                          </button>
                        )}
                        
                        {project.repository && (
                          <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200 group/btn">
                            <GitBranch className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                            <span>Repository</span>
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

                      {/* Expanded Details */}
                      {selectedProject === project.id && (
                        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-slate-600/50 relative z-10">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                                <Settings className="w-4 h-4 text-orange-400" />
                                Technical Details
                              </h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400">Platform:</span>
                                  <span className="text-slate-300">{project.platform}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400">Status:</span>
                                  <span className="text-slate-300 capitalize">{project.status}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400">Performance:</span>
                                  <span className="text-slate-300">{project.metrics.fps} FPS</span>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                                <Layers className="w-4 h-4 text-purple-400" />
                                Key Features
                              </h4>
                              <div className="space-y-1">
                                {project.features.slice(0, 4).map((feature: string, idx: number) => (
                                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                                    <div className="w-1 h-1 bg-orange-400 rounded-full"></div>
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
            )}

            {activeTab === 'engine' && (
              <div className="space-y-6">
                {/* Game Engine Console Interface */}
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <h2 className="text-xl font-bold text-white">
                        Game Engine Console
                      </h2>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={handlePlayToggle}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                          isPlaying 
                            ? 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white'
                            : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white'
                        }`}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        <span className="text-sm">{isPlaying ? 'Stop Engine' : 'Start Engine'}</span>
                      </button>
                      <button className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                        <RotateCcw className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200">
                        <Settings className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Scene Hierarchy */}
                    <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                      <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-blue-400" />
                        Scene Hierarchy
                      </h3>
                      <div className="space-y-2 text-sm">
                        {[
                          { name: '📁 Main Camera', status: 'active', color: 'bg-green-400' },
                          { name: '📁 Player Controller', status: 'active', color: 'bg-blue-400' },
                          { name: '📁 Particle System', status: 'running', color: 'bg-purple-400' },
                          { name: '📁 Environment', status: 'loaded', color: 'bg-orange-400' },
                          { name: '📁 UI Canvas', status: 'ready', color: 'bg-yellow-400' },
                          { name: '📁 Audio Manager', status: 'idle', color: 'bg-slate-400' }
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 ${item.color} rounded-full animate-pulse`}></div>
                              <span className="text-slate-300">{item.name}</span>
                            </div>
                            <span className="text-xs text-slate-400 capitalize">{item.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Inspector Panel */}
                    <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                      <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Settings className="w-4 h-4 text-green-400" />
                        Object Inspector
                      </h3>
                      <div className="space-y-3 text-sm">
                        <div>
                          <label className="text-slate-400 block mb-1">Transform</label>
                          <div className="grid grid-cols-3 gap-2">
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="X: 0.0" />
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="Y: 0.0" />
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="Z: 0.0" />
                          </div>
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-1">Rotation</label>
                          <div className="grid grid-cols-3 gap-2">
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="X: 0°" />
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="Y: 0°" />
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="Z: 0°" />
                          </div>
                        </div>
                        <div>
                          <label className="text-slate-400 block mb-1">Scale</label>
                          <div className="grid grid-cols-3 gap-2">
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="X: 1.0" />
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="Y: 1.0" />
                            <input className="bg-slate-800/50 border border-slate-600 rounded px-2 py-1 text-xs text-slate-300" placeholder="Z: 1.0" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Console Output */}
                    <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                      <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-purple-400" />
                        Engine Console
                      </h3>
                      <div className="space-y-1 text-xs font-mono h-32 overflow-y-auto">
                        <div className="text-green-400">✓ [00:00:01] Engine initialized successfully</div>
                        <div className="text-blue-400">ℹ [00:00:02] Loading game assets...</div>
                        <div className="text-yellow-400">⚠ [00:00:03] GPU memory usage: {systemMetrics.gpu}%</div>
                        <div className="text-green-400">✓ [00:00:04] Particle system started</div>
                        <div className="text-purple-400">⚡ [00:00:05] Rendering at {systemMetrics.fps} FPS</div>
                        <div className="text-orange-400">📊 [00:00:06] Draw calls: {systemMetrics.drawCalls}</div>
                        <div className="text-slate-400">🔄 [00:00:07] Scene update complete</div>
                        {isPlaying && <div className="text-green-400 animate-pulse">⚡ [LIVE] Engine running...</div>}
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-semibold flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-orange-400" />
                        Performance Metrics
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          engineStatus === 'running' ? 'bg-green-400' : 
                          engineStatus === 'loading' ? 'bg-yellow-400' : 
                          engineStatus === 'error' ? 'bg-red-400' : 'bg-slate-400'
                        } animate-pulse`}></div>
                        <span className="text-sm text-slate-300 capitalize">{engineStatus}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Frame Rate', value: `${systemMetrics.fps}`, unit: 'FPS', color: 'text-green-400', icon: <TrendingUp className="w-4 h-4" /> },
                        { label: 'Memory Usage', value: `${systemMetrics.memory}`, unit: '%', color: 'text-blue-400', icon: <Cpu className="w-4 h-4" /> },
                        { label: 'GPU Load', value: `${systemMetrics.gpu}`, unit: '%', color: 'text-purple-400', icon: <Activity className="w-4 h-4" /> },
                        { label: 'Draw Calls', value: `${systemMetrics.drawCalls}`, unit: '', color: 'text-orange-400', icon: <Target className="w-4 h-4" /> }
                      ].map((metric, idx) => (
                        <div key={idx} className="text-center bg-slate-800/50 rounded-lg p-3">
                          <div className={`flex items-center justify-center gap-1 mb-2 ${metric.color}`}>
                            {metric.icon}
                            <div className="text-2xl font-bold">{metric.value}{metric.unit}</div>
                          </div>
                          <div className="text-xs text-slate-400">{metric.label}</div>
                          <div className="w-full bg-slate-700 rounded-full h-1 mt-2">
                            <div 
                              className={`h-1 rounded-full bg-gradient-to-r ${
                                idx === 0 ? 'from-green-500 to-emerald-500' :
                                idx === 1 ? 'from-blue-500 to-cyan-500' :
                                idx === 2 ? 'from-purple-500 to-pink-500' :
                                'from-orange-500 to-red-500'
                              }`}
                              style={{ width: `${metric.value}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'demo' && (
              <div className="space-y-6">
                {/* Enhanced 3D Demo Canvas */}
                <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-600/50 overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border-b border-slate-700/50 bg-slate-800/30">
                    <div className="flex items-center gap-3 mb-2 sm:mb-0">
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <span className="text-slate-400 text-sm font-mono">three_js_playground.js</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <select 
                        value={sceneType}
                        onChange={(e) => setSceneType(e.target.value as any)}
                        className="bg-slate-700/50 border border-slate-600 rounded px-3 py-1 text-sm text-slate-300"
                      >
                        <option value="particles">Particle System</option>
                        <option value="geometry">3D Geometry</option>
                        <option value="advanced">Advanced Scene</option>
                      </select>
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
                      className={`w-full ${isFullscreen ? 'h-screen' : 'h-64 md:h-96'} cursor-pointer transition-all duration-300`}
                      style={{ 
                        background: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%)'
                      }}
                    />
                    
                    {/* Interactive Controls Overlay */}
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      <button
                        onClick={handlePlayToggle}
                        className={`p-3 rounded-lg transition-all duration-200 ${
                          isPlaying 
                            ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/25'
                            : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25'
                        }`}
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      </button>
                      <button className="p-3 bg-slate-700/80 hover:bg-slate-600/80 rounded-lg text-slate-300 hover:text-white transition-all duration-200 backdrop-blur-sm">
                        <RotateCcw className="w-5 h-5" />
                      </button>
                      <button className="p-3 bg-slate-700/80 hover:bg-slate-600/80 rounded-lg text-slate-300 hover:text-white transition-all duration-200 backdrop-blur-sm">
                        <Settings className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Enhanced Scene Information */}
                    <div className="absolute top-4 right-4 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4 border border-slate-600/50 min-w-48">
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-400' : 'bg-slate-400'} animate-pulse`}></div>
                        <span className="text-sm font-semibold text-white">Live Scene</span>
                      </div>
                      <div className="space-y-2 text-xs text-slate-300">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Particles:</span>
                          <span>{window.innerWidth < 768 ? '500' : '1,500'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">FPS:</span>
                          <span className="text-green-400">{systemMetrics.fps}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Draw Calls:</span>
                          <span className="text-blue-400">{systemMetrics.drawCalls}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Status:</span>
                          <span className={isPlaying ? 'text-green-400' : 'text-orange-400'}>
                            {isPlaying ? 'Playing' : 'Paused'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Mouse interaction hint */}
                    <div className="absolute bottom-4 right-4 bg-slate-800/80 backdrop-blur-sm rounded-lg p-3 border border-slate-600/50">
                      <div className="text-xs text-slate-400 text-center">
                        <div className="mb-1">🖱️ Move mouse to interact</div>
                        <div>🎮 Click to focus</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scene Controls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Settings className="w-4 h-4 text-orange-400" />
                      Scene Controls
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-slate-400 mb-2">Scene Type</label>
                        <select 
                          value={sceneType}
                          onChange={(e) => setSceneType(e.target.value as any)}
                          className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-300"
                        >
                          <option value="particles">Particle System</option>
                          <option value="geometry">3D Geometry</option>
                          <option value="advanced">Advanced Scene</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm text-slate-400 mb-2">Animation Speed</label>
                        <input 
                          type="range" 
                          min="0" 
                          max="2" 
                          step="0.1" 
                          defaultValue="1"
                          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-slate-400 mb-2">Particle Count</label>
                        <input 
                          type="range" 
                          min="100" 
                          max="2000" 
                          step="100" 
                          defaultValue={window.innerWidth < 768 ? "500" : "1500"}
                          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-purple-400" />
                      Rendering Stats
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'Triangles', value: '2.5K', color: 'text-green-400' },
                        { label: 'Vertices', value: '1.8K', color: 'text-blue-400' },
                        { label: 'Materials', value: '3', color: 'text-purple-400' },
                        { label: 'Textures', value: '1', color: 'text-orange-400' }
                      ].map((stat, idx) => (
                        <div key={idx} className="text-center bg-slate-700/30 rounded-lg p-3">
                          <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                          <div className="text-xs text-slate-400">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-6">
                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gameSkills.map((skill, index) => (
                    <div
                      key={skill.name}
                      className="group bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6 hover:border-slate-500/50 transition-all duration-300 hover:scale-105 relative overflow-hidden"
                    >
                      {/* Hover glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center text-xl group-hover:rotate-12 transition-transform duration-300`}>
                              {skill.icon}
                            </div>
                            <div>
                              <h3 className="text-white font-semibold">{skill.name}</h3>
                              <p className="text-xs text-slate-400">{skill.category}</p>
                            </div>
                          </div>
                          <span className="text-2xl font-bold text-slate-300 group-hover:text-white transition-colors">
                            {skill.level}%
                          </span>
                        </div>
                        
                        <div className="mb-3">
                          <div className="w-full bg-slate-700/50 rounded-full h-3">
                            <div 
                              className={`h-3 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out relative overflow-hidden`}
                              style={{ 
                                width: `${skill.level}%`,
                                animationDelay: `${index * 100}ms`
                              }}
                            >
                              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Beginner</span>
                          <span>Intermediate</span>
                          <span>Expert</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Skill Categories Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { category: 'Game Engines', count: 2, color: 'from-green-500 to-emerald-500', icon: <Gamepad2 className="w-5 h-5" /> },
                    { category: 'Web Graphics', count: 2, color: 'from-purple-500 to-pink-500', icon: <Globe className="w-5 h-5" /> },
                    { category: 'Programming', count: 1, color: 'from-orange-500 to-red-500', icon: <Code className="w-5 h-5" /> },
                    { category: 'Systems', count: 4, color: 'from-blue-500 to-cyan-500', icon: <Activity className="w-5 h-5" /> }
                  ].map((category, idx) => (
                    <div
                      key={category.category}
                      className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-4 hover:border-slate-500/50 transition-all duration-300 group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${category.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                          {category.icon}
                        </div>
                        <span className="text-2xl font-bold text-slate-300 group-hover:text-white transition-colors">
                          {category.count}
                        </span>
                      </div>
                      <h4 className="text-white font-semibold text-sm">{category.category}</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        {category.count} {category.count === 1 ? 'Technology' : 'Technologies'}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Experience Timeline */}
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-orange-400" />
                    Development Journey
                  </h3>
                  <div className="space-y-4">
                    {[
                      {
                        year: '2024',
                        title: 'Advanced Game Development',
                        description: 'Mastering Quetzalint engine, React Native games, and WebGL optimization',
                        color: 'from-green-500 to-emerald-500',
                        status: 'current'
                      },
                      {
                        year: '2023',
                        title: 'Web Graphics & 3D',
                        description: 'Deep dive into Three.js, WebGL shaders, and browser-based game engines',
                        color: 'from-purple-500 to-pink-500',
                        status: 'completed'
                      },
                      {
                        year: '2022',
                        title: 'Mobile Game Development',
                        description: 'Started with Unity, moved to native Android development with Kotlin',
                        color: 'from-blue-500 to-cyan-500',
                        status: 'completed'
                      },
                      {
                        year: '2021',
                        title: 'Programming Foundations',
                        description: 'Built strong foundation in game programming and graphics programming',
                        color: 'from-orange-500 to-red-500',
                        status: 'completed'
                      }
                    ].map((milestone, idx) => (
                      <div key={milestone.year} className="flex gap-4 group">
                        <div className="flex flex-col items-center">
                          <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${milestone.color} ${
                            milestone.status === 'current' ? 'animate-pulse' : ''
                          } group-hover:scale-125 transition-transform duration-300`}></div>
                          {idx < 3 && <div className="w-px h-12 bg-slate-600/50 mt-2"></div>}
                        </div>
                        <div className="flex-1 pb-8">
                          <div className="flex items-center gap-3 mb-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${milestone.color} text-white`}>
                              {milestone.year}
                            </span>
                            {milestone.status === 'current' && (
                              <span className="px-2 py-1 bg-green-500/20 border border-green-500/50 rounded text-xs text-green-400">
                                Current
                              </span>
                            )}
                          </div>
                          <h4 className="text-white font-semibold mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-orange-400 group-hover:to-red-400 transition-all duration-300">
                            {milestone.title}
                          </h4>
                          <p className="text-slate-400 text-sm">{milestone.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tools & Frameworks */}
                <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg border border-slate-600/50 p-6">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-purple-400" />
                    Tools & Frameworks
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[
                      { name: 'Android Studio', icon: '🔧', level: 90 },
                      { name: 'Visual Studio Code', icon: '💻', level: 95 },
                      { name: 'Blender', icon: '🎭', level: 75 },
                      { name: 'Git/GitHub', icon: '📚', level: 88 },
                      { name: 'Node.js', icon: '🟢', level: 85 },
                      { name: 'Docker', icon: '🐳', level: 70 },
                      { name: 'Firebase', icon: '🔥', level: 82 },
                      { name: 'WebPack', icon: '📦', level: 78 }
                    ].map((tool, idx) => (
                      <div
                        key={tool.name}
                        className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/50 hover:border-slate-500/50 transition-all duration-300 group text-center"
                      >
                        <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                          {tool.icon}
                        </div>
                        <h4 className="text-white font-medium text-sm mb-2">{tool.name}</h4>
                        <div className="w-full bg-slate-800/50 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-1000 ease-out"
                            style={{ 
                              width: `${tool.level}%`,
                              animationDelay: `${idx * 100}ms`
                            }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-400 mt-1 block">{tool.level}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Footer */}
        <div className="flex-shrink-0 p-4 border-t border-slate-700/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-slate-400 text-sm">System Online</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-orange-400" />
                  <span className="text-slate-400 text-sm">Performance: Optimal</span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-purple-400" />
                  <span className="text-slate-400 text-sm">Rendering: Active</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200 group">
                  <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">Portfolio</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-slate-300 hover:text-white transition-all duration-200 group">
                  <GitBranch className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">GitHub</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/50 hover:from-orange-500/30 hover:to-red-500/30 rounded-lg text-orange-400 hover:text-orange-300 transition-all duration-200 group">
                  <Users className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">Contact</span>
                </button>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-700/50">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
                <div>© 2024 Game Development Portfolio - Built with React, Three.js & Modern Web Technologies</div>
                <div className="flex items-center gap-4">
                  <span>Version 2.1.0</span>
                  <span>•</span>
                  <span>Last Updated: {new Date().toLocaleDateString()}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <div className="w-1 h-1 bg-green-400 rounded-full animate-pulse"></div>
                    Live
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 

export default GameDevZone;