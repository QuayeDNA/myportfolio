import { NavItem, Skill } from '../types';

// Navigation items for the right sidebar
export const navigationItems: NavItem[] = [
  {
    id: 'profile',
    label: 'Profile',
    icon: 'User',
    path: '/',
    tooltip: 'Profile & About'
  },
  {
    id: 'education',
    label: 'Education',
    icon: 'GraduationCap',
    path: '/education',
    tooltip: 'Education & Courses'
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: 'Briefcase',
    path: '/experience',
    tooltip: 'Work Experience'
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: 'Code',
    path: '/projects',
    tooltip: 'Projects & Portfolio'
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: 'Mail',
    path: '/contact',
    tooltip: 'Get In Touch'
  }
];

// Demo skills data organized by categories
export const skillsByCategory = {
  design: [
    { id: 'photoshop', name: 'Photoshop', level: 90 },
    { id: 'adobe-xd', name: 'Adobe XD', level: 85 },
    { id: 'figma', name: 'Figma', level: 88 },
    { id: 'inkscape', name: 'InkScape', level: 85 },
    { id: 'illustrator', name: 'Illustrator', level: 80 },
  ],
  software: [
    { id: 'javascript', name: 'JavaScript', level: 95 },
    { id: 'react', name: 'React', level: 90 },
    { id: 'typescript', name: 'TypeScript', level: 85 },
    { id: 'nodejs', name: 'Node.js', level: 80 },
    { id: 'tailwind', name: 'Tailwind CSS', level: 95 },
  ],
  technical: [
    { id: 'git', name: 'Git', level: 90 },
    { id: 'html-css', name: 'HTML/CSS', level: 95 },
    { id: 'sql', name: 'SQL', level: 75 },
    { id: 'java', name: 'Java', level: 70 },
    { id: 'python', name: 'Python', level: 65 },
  ],
  gamedev: [
    { id: 'unity', name: 'Unity', level: 75 },
    { id: 'godot', name: 'Godot', level: 70 },
    { id: 'gdevelop', name: 'GDevelop', level: 80 },
    { id: 'aseprite', name: 'Aseprite', level: 85 },
    { id: 'csharp', name: 'C# (Unity)', level: 70 },
  ]
};

// Legacy skills array (keeping for backward compatibility)
export const demoSkills: Skill[] = [
  // Technical Skills
  { id: '1', name: 'InkScape', level: 85, category: 'technical' },
  { id: '2', name: 'Photoshop', level: 90, category: 'design' },
  { id: '3', name: 'JavaScript', level: 95, category: 'technical' },
  { id: '4', name: 'Adobe XD', level: 80, category: 'design' },
  { id: '5', name: 'React', level: 90, category: 'technical' },
  { id: '6', name: 'Figma', level: 85, category: 'design' },
  { id: '7', name: 'TypeScript', level: 85, category: 'technical' },
  { id: '8', name: 'Node.js', level: 80, category: 'technical' },
  { id: '9', name: 'Tailwind CSS', level: 95, category: 'technical' },
  { id: '10', name: 'Git', level: 90, category: 'technical' },
];

// Contact information
export const contactInfo = {
  phone: '+233(0)20456 3234',
  email: 'daviedout245@gmail.com',
  github: '@QuayeGD',
  linkedin: '@QuayeGD'
};
