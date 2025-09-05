import { Project, ProjectCategory } from '../types/project';

export const projectCategories: ProjectCategory[] = [
  {
    id: 'software',
    name: 'Software Development',
    icon: 'Code',
    description: 'Web applications, mobile apps, and software solutions',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'design',
    name: 'UI/UX Design',
    icon: 'Palette',
    description: 'User interfaces, branding, and visual design projects',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 'game',
    name: 'Game Development',
    icon: 'Gamepad2',
    description: 'Game projects, prototypes, and interactive experiences',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 'academic',
    name: 'Academic Projects',
    icon: 'GraduationCap',
    description: 'University assignments and research projects',
    color: 'from-green-500 to-emerald-500'
  }
];

export const projects: Project[] = [
  // Software Development Projects
  {
    id: 'portfolio-v2',
    title: 'Personal Portfolio Website',
    description: 'A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features include responsive design, smooth animations, and optimized performance. The site showcases my work, skills, and experience in an interactive and visually appealing way.',
    shortDescription: 'Modern portfolio website with React and TypeScript',
    category: 'software',
    images: [
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://portfolio.example.com',
    githubUrl: 'https://github.com/example/portfolio',
    orientation: 'landscape',
    year: '2024',
    status: 'completed',
    featured: true
  },
  {
    id: 'ecommerce-dashboard',
    title: 'E-commerce Admin Dashboard',
    description: 'A comprehensive admin dashboard for managing e-commerce operations. Built with React and features real-time analytics, inventory management, order processing, and customer relationship tools. Includes advanced charts, data visualization, and responsive design.',
    shortDescription: 'Admin dashboard for e-commerce management',
    category: 'software',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
    liveUrl: 'https://dashboard.example.com',
    githubUrl: 'https://github.com/example/dashboard',
    orientation: 'landscape',
    year: '2024',
    status: 'in-progress'
  },
  {
    id: 'task-manager',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, team collaboration features, and project tracking. Built with modern web technologies and optimized for productivity.',
    shortDescription: 'Collaborative task management with real-time updates',
    category: 'software',
    images: [
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop'
    ],
    technologies: ['Vue.js', 'Firebase', 'Vuetify'],
    liveUrl: 'https://tasks.example.com',
    orientation: 'landscape',
    year: '2023',
    status: 'completed'
  },

  // Design Projects
  {
    id: 'mobile-banking-ui',
    title: 'Mobile Banking App UI',
    description: 'Complete UI/UX design for a modern mobile banking application. Includes user research, wireframing, prototyping, and final high-fidelity designs. Focus on security, accessibility, and user experience.',
    shortDescription: 'Modern mobile banking app interface design',
    category: 'design',
    images: [
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=800&fit=crop',
      'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=800&fit=crop',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=800&fit=crop'
    ],
    technologies: ['Figma', 'Adobe XD', 'Principle'],
    orientation: 'portrait',
    year: '2024',
    status: 'completed',
    featured: true
  },
  {
    id: 'restaurant-branding',
    title: 'Restaurant Brand Identity',
    description: 'Complete brand identity design for a modern restaurant chain. Includes logo design, brand guidelines, menu design, packaging, and marketing materials. Created a cohesive visual identity that reflects the restaurant\'s values and target audience.',
    shortDescription: 'Complete brand identity for restaurant chain',
    category: 'design',
    images: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop'
    ],
    technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'InDesign'],
    orientation: 'landscape',
    year: '2023',
    status: 'completed'
  },
  {
    id: 'social-media-designs',
    title: 'Social Media Campaign',
    description: 'Design assets for a comprehensive social media campaign including Instagram posts, Stories, Facebook covers, and promotional materials. Consistent visual language across all platforms.',
    shortDescription: 'Social media campaign design assets',
    category: 'design',
    images: [
      'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=600&fit=crop'
    ],
    technologies: ['Adobe Creative Suite', 'Canva'],
    orientation: 'square',
    year: '2024',
    status: 'completed'
  },

  // Game Development Projects
  {
    id: 'puzzle-adventure',
    title: 'Puzzle Adventure Game',
    description: 'A 2D puzzle adventure game built with Unity. Features include level progression, character development, inventory system, and engaging storyline. Optimized for both mobile and desktop platforms.',
    shortDescription: '2D puzzle adventure with engaging storyline',
    category: 'game',
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&h=600&fit=crop'
    ],
    technologies: ['Unity', 'C#', 'Blender'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.example.puzzle',
    orientation: 'landscape',
    year: '2024',
    status: 'in-progress'
  },
  {
    id: 'endless-runner',
    title: 'Endless Runner Mobile Game',
    description: 'Fast-paced endless runner game for mobile devices. Features procedural level generation, power-ups, achievements, and leaderboards. Built with performance optimization for smooth gameplay.',
    shortDescription: 'Fast-paced endless runner for mobile',
    category: 'game',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=800&fit=crop'
    ],
    technologies: ['Unity', 'C#', 'Firebase'],
    orientation: 'portrait',
    year: '2023',
    status: 'completed'
  },

  // Academic Projects
  {
    id: 'campus-guide',
    title: 'Campus Navigation System',
    description: 'A comprehensive campus navigation system developed as a final year project. Features include interactive maps, real-time location tracking, building information, and event scheduling. Built to help students and visitors navigate the university campus efficiently.',
    shortDescription: 'University campus navigation and information system',
    category: 'academic',
    images: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop'
    ],
    technologies: ['Java', 'Android Studio', 'Google Maps API', 'SQLite'],
    githubUrl: 'https://github.com/example/campus-guide',
    orientation: 'landscape',
    year: '2023',
    status: 'completed',
    featured: true
  },
  {
    id: 'data-visualization',
    title: 'Student Performance Analytics',
    description: 'Data visualization project analyzing student performance patterns using machine learning algorithms. Created interactive dashboards and reports to help educational institutions make data-driven decisions.',
    shortDescription: 'ML-powered student performance analytics',
    category: 'academic',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
    ],
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Scikit-learn'],
    githubUrl: 'https://github.com/example/student-analytics',
    orientation: 'landscape',
    year: '2023',
    status: 'completed'
  }
];
