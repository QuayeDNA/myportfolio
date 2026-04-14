import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { useSiteDataContext } from '../../contexts/old/SiteDataContext';
import { Project } from '../../types/project';

interface ProjectGlobeProps {
  onProjectSelect: (project: Project) => void;
}

interface GlobeProject {
  project: Project;
  sphere: THREE.Mesh;
  interactionSphere: THREE.Mesh;
  position: THREE.Vector3;
  originalPosition: THREE.Vector3;
  textSprite?: THREE.Sprite;
  circleGroup?: THREE.Group;
}

export const ProjectGlobe: React.FC<ProjectGlobeProps> = ({ onProjectSelect }) => {
  const { projects } = useSiteDataContext();
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const globeProjectsRef = useRef<GlobeProject[]>([]);
  const frameRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const rotationRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const raycasterRef = useRef<THREE.Raycaster | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const isInitializedRef = useRef(false);
  
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Category colors and icons for project items
  const categoryColors: Record<string, string> = {
    'software': '#00ff88',
    'design': '#ff6b6b', 
    'game': '#4ecdc4',
    'academic': '#ffe66d'
  };

  // Category icons (using simple shapes for Three.js)
  const categoryIcons: Record<string, string> = {
    'software': '⚡', // Code/Lightning
    'design': '🎨', // Palette
    'game': '🎮', // Game controller
    'academic': '🎓'  // Graduation cap
  };

  // Initialize Three.js scene
  const initScene = useCallback(() => {
    if (!mountRef.current || isInitializedRef.current) return;

    isInitializedRef.current = true;
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x1a1a2e, 10, 50);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 5;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // Raycaster for mouse interaction
    raycasterRef.current = new THREE.Raycaster();

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.camera.near = 0.1;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    scene.add(directionalLight);

    // Create globe group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    // Create wireframe globe
    const globeGeometry = new THREE.SphereGeometry(2, 32, 32);
    const globeMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      wireframe: true,
      transparent: true,
      opacity: 0.1
    });
    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    globeGroup.add(globe);

    // Add particles
    addParticles(scene);

    // Add project spheres
    addProjectSpheres(globeGroup);

    // Set loading to false
    setIsLoading(false);
  }, []);

  // Add particles for ambience
  const addParticles = (scene: THREE.Scene) => {
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 1000;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00ff88,
      size: 0.02,
      transparent: true,
      opacity: 0.6
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
  };

  // Add project spheres to the globe
  const addProjectSpheres = (globeGroup: THREE.Group) => {
    const radius = 2.2;
    const projectSpheres: GlobeProject[] = [];

    projects.forEach((project, index) => {
      // Calculate position on sphere
      const phi = Math.acos(-1 + (2 * index) / projects.length);
      const theta = Math.sqrt(projects.length * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      // Create visual circle for project with icon
      const circleGroup = new THREE.Group();
      
      // Create circular background
      const circleGeometry = new THREE.CircleGeometry(0.15, 32);
      const circleMaterial = new THREE.MeshLambertMaterial({
        color: categoryColors[project.category] || '#00ff88',
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide
      });

      const circle = new THREE.Mesh(circleGeometry, circleMaterial);
      
      // Create border ring for better definition
      const ringGeometry = new THREE.RingGeometry(0.14, 0.16, 32);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      
      // Create icon sprite
      const iconSprite = createIconSprite(project.category);
      iconSprite.scale.set(0.12, 0.12, 1);
      
      // Position circle to face camera (billboard effect)
      circleGroup.add(circle);
      circleGroup.add(ring);
      circleGroup.add(iconSprite);
      circleGroup.position.set(x, y, z);
      
      // Make circle always face the camera
      circleGroup.lookAt(new THREE.Vector3(0, 0, 0));

      // Create larger invisible interaction sphere for easier clicking
      const interactionGeometry = new THREE.SphereGeometry(0.25, 16, 16);
      const interactionMaterial = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        visible: false
      });
      const interactionSphere = new THREE.Mesh(interactionGeometry, interactionMaterial);
      interactionSphere.position.set(x, y, z);
      
      // Add user data for identification
      circle.userData = { project, index, type: 'visual' };
      interactionSphere.userData = { project, index, type: 'interaction' };

      globeGroup.add(circleGroup);
      globeGroup.add(interactionSphere);

      // Create high-resolution text sprite for project title
      const textSprite = createHighResTextSprite(project.title);
      textSprite.position.set(x, y + 0.25, z);
      textSprite.scale.set(0.5, 0.25, 1);
      globeGroup.add(textSprite);

      projectSpheres.push({
        project,
        sphere: circle, // Store circle as sphere for compatibility
        interactionSphere,
        position: new THREE.Vector3(x, y, z),
        originalPosition: new THREE.Vector3(x, y, z),
        textSprite,
        circleGroup // Store the group for future reference
      });
    });

    globeProjectsRef.current = projectSpheres;
  };

  // Create high-resolution text sprite for project labels
  const createHighResTextSprite = (text: string) => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;
    
    // Use higher resolution canvas for crisp text
    const scaleFactor = 4; // Higher scale for better resolution
    canvas.width = 512 * scaleFactor;
    canvas.height = 128 * scaleFactor;
    
    // Scale the context to match the higher resolution
    context.scale(scaleFactor, scaleFactor);

    // Clear with transparent background
    context.clearRect(0, 0, 512, 128);
    
    // Add subtle background with rounded corners
    context.fillStyle = 'rgba(0, 0, 0, 0.8)';
    context.beginPath();
    context.roundRect(10, 30, 492, 68, 15);
    context.fill();

    // Enhanced text styling
    context.fillStyle = '#ffffff';
    context.font = 'bold 28px Inter, -apple-system, system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    
    // Add subtle text shadow for better readability
    context.shadowColor = 'rgba(0, 0, 0, 0.8)';
    context.shadowBlur = 4;
    context.shadowOffsetX = 1;
    context.shadowOffsetY = 1;
    
    context.fillText(text, 256, 64);

    const texture = new THREE.CanvasTexture(canvas);
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    
    const spriteMaterial = new THREE.SpriteMaterial({ 
      map: texture, 
      transparent: true,
      alphaTest: 0.001
    });
    const sprite = new THREE.Sprite(spriteMaterial);

    return sprite;
  };

  // Create icon sprite for category identification
  const createIconSprite = (category: string) => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d')!;
    
    const size = 128;
    canvas.width = size;
    canvas.height = size;

    // Clear with transparent background
    context.clearRect(0, 0, size, size);

    // Set icon style
    context.fillStyle = '#ffffff';
    context.font = 'bold 72px Inter, -apple-system, system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    
    // Add subtle shadow for better visibility
    context.shadowColor = 'rgba(0, 0, 0, 0.8)';
    context.shadowBlur = 3;
    context.shadowOffsetX = 1;
    context.shadowOffsetY = 1;
    
    // Draw category icon
    const icon = categoryIcons[category] || '⚡';
    context.fillText(icon, size / 2, size / 2);

    const texture = new THREE.CanvasTexture(canvas);
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    
    const spriteMaterial = new THREE.SpriteMaterial({ 
      map: texture, 
      transparent: true,
      alphaTest: 0.001
    });
    const sprite = new THREE.Sprite(spriteMaterial);

    return sprite;
  };

  // Mouse event handlers
  const handleMouseDown = useCallback((event: MouseEvent) => {
    event.preventDefault();
    isDraggingRef.current = true;
    setIsAutoRotating(false);
    mouseRef.current = { x: event.clientX, y: event.clientY };
  }, []);

  const handleMouseMove = useCallback((event: MouseEvent) => {
    event.preventDefault();
    if (isDraggingRef.current) {
      const deltaX = event.clientX - mouseRef.current.x;
      const deltaY = event.clientY - mouseRef.current.y;

      targetRotationRef.current.y += deltaX * 0.005;
      targetRotationRef.current.x -= deltaY * 0.005;

      // Clamp vertical rotation to prevent flipping
      targetRotationRef.current.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotationRef.current.x));

      mouseRef.current = { x: event.clientX, y: event.clientY };
    } else {
      // Handle hover detection
      handleHover(event);
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  const handleWheel = useCallback((event: WheelEvent) => {
    event.preventDefault();
    if (!cameraRef.current) return;

    const zoomSpeed = 0.7;
    const minDistance = 2;
    const maxDistance = 12;

    cameraRef.current.position.z += event.deltaY * zoomSpeed * 0.01;
    cameraRef.current.position.z = Math.max(minDistance, Math.min(maxDistance, cameraRef.current.position.z));
  }, []);

  const handleHover = useCallback((event: MouseEvent) => {
    if (isDraggingRef.current || !mountRef.current || !cameraRef.current || !raycasterRef.current) return;

    const rect = mountRef.current.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );

    raycasterRef.current.setFromCamera(mouse, cameraRef.current);
    
    // Check circle groups for interaction detection
    const allCircles: THREE.Object3D[] = [];
    globeProjectsRef.current.forEach(gp => {
      if (gp.circleGroup) {
        // Add all meshes from the circle group
        gp.circleGroup.children.forEach(child => {
          if (child instanceof THREE.Mesh) {
            allCircles.push(child);
          }
        });
      }
    });
    
    const intersects = raycasterRef.current.intersectObjects(allCircles);

    if (intersects.length > 0) {
      const intersectedObject = intersects[0].object as THREE.Mesh;
      const project = intersectedObject.userData.project;
      setHoveredProject(project);
      document.body.style.cursor = 'pointer';
    } else {
      setHoveredProject(null);
      document.body.style.cursor = 'default';
    }
  }, []);

  const handleClick = useCallback((event: MouseEvent) => {
    if (isDraggingRef.current) return;

    if (!mountRef.current || !cameraRef.current || !raycasterRef.current) return;

    const rect = mountRef.current.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );

    raycasterRef.current.setFromCamera(mouse, cameraRef.current);
    
    // Check circle groups for clicking
    const allCircles: THREE.Object3D[] = [];
    globeProjectsRef.current.forEach(gp => {
      if (gp.circleGroup) {
        // Add all meshes from the circle group
        gp.circleGroup.children.forEach(child => {
          if (child instanceof THREE.Mesh) {
            allCircles.push(child);
          }
        });
      }
    });
    
    const intersects = raycasterRef.current.intersectObjects(allCircles);

    if (intersects.length > 0) {
      const intersectedObject = intersects[0].object as THREE.Mesh;
      const project = intersectedObject.userData.project;
      onProjectSelect(project);
    }
  }, [onProjectSelect]);

  // Animation loop
  const animate = useCallback(() => {
    if (!sceneRef.current || !cameraRef.current || !rendererRef.current || !globeGroupRef.current) return;

    // Auto rotation
    if (isAutoRotating) {
      targetRotationRef.current.y += 0.005;
    }

    // Smooth rotation interpolation
    rotationRef.current.x += (targetRotationRef.current.x - rotationRef.current.x) * 0.05;
    rotationRef.current.y += (targetRotationRef.current.y - rotationRef.current.y) * 0.05;

    globeGroupRef.current.rotation.x = rotationRef.current.x;
    globeGroupRef.current.rotation.y = rotationRef.current.y;

    // Animate project circles
    globeProjectsRef.current.forEach((globeProject) => {
      const { circleGroup, textSprite, project } = globeProject;
      
      // Enhanced pulse effect for hovered project
      if (hoveredProject && hoveredProject.id === project.id) {
        const scale = 1.8 + Math.sin(Date.now() * 0.01) * 0.3;
        if (circleGroup) {
          circleGroup.scale.setScalar(scale);
        }
        if (textSprite) {
          textSprite.material.opacity = 1;
          textSprite.scale.set(0.6, 0.3, 1);
        }
      } else {
        if (circleGroup) {
          circleGroup.scale.setScalar(1);
        }
        if (textSprite) {
          textSprite.material.opacity = 0.7;
          textSprite.scale.set(0.4, 0.2, 1);
        }
      }
    });

    rendererRef.current.render(sceneRef.current, cameraRef.current);
    frameRef.current = requestAnimationFrame(animate);
  }, [isAutoRotating, hoveredProject]);

  // Handle window resize
  const handleResize = useCallback(() => {
    if (!mountRef.current || !cameraRef.current || !rendererRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    cameraRef.current.aspect = width / height;
    cameraRef.current.updateProjectionMatrix();
    rendererRef.current.setSize(width, height);
  }, []);

  // Add event listeners
  useEffect(() => {
    if (!mountRef.current) return;

    const mount = mountRef.current;
    
    mount.addEventListener('mousedown', handleMouseDown);
    mount.addEventListener('mousemove', handleMouseMove);
    mount.addEventListener('mouseup', handleMouseUp);
    mount.addEventListener('click', handleClick);
    mount.addEventListener('wheel', handleWheel, { passive: false });

    // Global mouse up to handle mouse release outside the element
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      mount.removeEventListener('mousedown', handleMouseDown);
      mount.removeEventListener('mousemove', handleMouseMove);
      mount.removeEventListener('mouseup', handleMouseUp);
      mount.removeEventListener('click', handleClick);
      mount.removeEventListener('wheel', handleWheel);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseDown, handleMouseMove, handleMouseUp, handleClick, handleWheel]);

  // Initialize scene on mount
  useEffect(() => {
    initScene();
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      if (rendererRef.current && mountRef.current?.contains(rendererRef.current.domElement)) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, [initScene]);

  // Start animation loop
  useEffect(() => {
    animate();
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [animate]);

  // Add resize listener
  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  return (
    <div className="relative w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900 z-20">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-green-400 text-sm">Loading 3D Globe...</p>
          </div>
        </div>
      )}

      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        style={{ minHeight: '500px', height: '60vh' }}
      />

      {/* Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={() => setIsAutoRotating(!isAutoRotating)}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
            isAutoRotating
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {isAutoRotating ? '⏸️ Auto' : '▶️ Manual'}
        </button>
      </div>

      {/* Hovered project info */}
      {hoveredProject && (
        <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 z-10 bg-black/90 backdrop-blur-sm text-white p-3 sm:p-4 rounded-xl shadow-2xl border border-slate-600">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <h3 className="font-bold text-base sm:text-lg text-green-400">{hoveredProject.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-2 capitalize">{hoveredProject.category}</p>
              <p className="text-xs sm:text-sm leading-relaxed">{hoveredProject.description}</p>
              <div className="flex flex-wrap gap-1 mt-2 sm:mt-3">
                {hoveredProject.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-slate-700/70 text-slate-200 px-2 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-2 sm:mt-0 sm:ml-4 flex sm:flex-col items-center sm:items-end justify-between sm:justify-start sm:text-right">
              <div className={`w-3 h-3 rounded-full sm:mb-2`} 
                   style={{ backgroundColor: categoryColors[hoveredProject.category] || '#00ff88' }}></div>
              <p className="text-xs text-slate-400">Click to explore</p>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-10 text-white/70 text-xs sm:text-sm bg-black/50 backdrop-blur-sm px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg">
        <p className="flex items-center space-x-1 sm:space-x-2">
          <span>🖱️</span>
          <span className="hidden sm:inline">Drag to rotate</span>
          <span className="sm:hidden">Drag</span>
          <span>•</span>
          <span>🖲️</span>
          <span className="hidden sm:inline">Scroll to zoom</span>
          <span className="sm:hidden">Zoom</span>
          <span>•</span>
          <span>👆</span>
          <span className="hidden sm:inline">Click projects</span>
          <span className="sm:hidden">Click</span>
        </p>
      </div>
    </div>
  );
};
