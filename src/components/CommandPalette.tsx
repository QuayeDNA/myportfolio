import React, { useState, useEffect, useRef } from 'react';
import { Search, Command, ArrowRight, Zap, User, Briefcase, Mail, Download, GraduationCap, Phone } from 'lucide-react';
import { projects } from '../constants/projectData';
import { useCommandPalette } from '../contexts/CommandPaletteContext';

interface Command {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  action: () => void;
  category: 'navigation' | 'projects' | 'actions' | 'social';
  keywords: string[];
}

export const CommandPalette: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [filteredCommands, setFilteredCommands] = useState<Command[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { isOpen, closeCommandPalette, navigateToPage, selectProject } = useCommandPalette();

  // Define all available commands
  const commands: Command[] = [
    // Navigation
    {
      id: 'nav-home',
      title: 'Go to Home',
      subtitle: 'Navigate to landing page',
      icon: <User className="w-4 h-4" />,
      action: () => { navigateToPage('/'); },
      category: 'navigation',
      keywords: ['home', 'landing', 'main', 'start']
    },
    {
      id: 'nav-projects',
      title: 'View Projects',
      subtitle: 'Browse my portfolio',
      icon: <Briefcase className="w-4 h-4" />,
      action: () => { navigateToPage('/projects'); },
      category: 'navigation',
      keywords: ['projects', 'portfolio', 'work', 'showcase']
    },
    {
      id: 'nav-education',
      title: 'Education',
      subtitle: 'View my educational background',
      icon: <GraduationCap className="w-4 h-4" />,
      action: () => { navigateToPage('/education'); },
      category: 'navigation',
      keywords: ['education', 'school', 'university', 'learning']
    },
    {
      id: 'nav-experience',
      title: 'Experience',
      subtitle: 'View my work experience',
      icon: <Briefcase className="w-4 h-4" />,
      action: () => { navigateToPage('/experience'); },
      category: 'navigation',
      keywords: ['experience', 'work', 'career', 'jobs']
    },
    {
      id: 'nav-contact',
      title: 'Contact',
      subtitle: 'Get in touch with me',
      icon: <Phone className="w-4 h-4" />,
      action: () => { navigateToPage('/contact'); },
      category: 'navigation',
      keywords: ['contact', 'reach', 'message', 'form']
    },
    
    // Quick Actions
    {
      id: 'action-contact',
      title: 'Email Me',
      subtitle: 'Send me a direct message',
      icon: <Mail className="w-4 h-4" />,
      action: () => { 
        window.location.href = 'mailto:davidquaye.dev@gmail.com'; 
        closeCommandPalette(); 
      },
      category: 'actions',
      keywords: ['contact', 'email', 'message', 'hire', 'reach']
    },
    {
      id: 'action-resume',
      title: 'Download Resume',
      subtitle: 'Get my latest CV',
      icon: <Download className="w-4 h-4" />,
      action: () => { 
        // Create a download link for resume
        const link = document.createElement('a');
        link.href = '/Quaye David_CV.pdf';
        link.download = 'David_Quaye_Resume.pdf';
        link.click();
        closeCommandPalette();
      },
      category: 'actions',
      keywords: ['resume', 'cv', 'download', 'hire', 'experience']
    },
    
    // Social Links
    {
      id: 'social-github',
      title: 'GitHub Profile',
      subtitle: 'View my repositories',
      icon: <Command className="w-4 h-4" />,
      action: () => { 
        window.open('https://github.com/QuayeDNA', '_blank'); 
        closeCommandPalette(); 
      },
      category: 'social',
      keywords: ['github', 'code', 'repositories', 'source']
    },
    {
      id: 'social-linkedin',
      title: 'LinkedIn Profile',
      subtitle: 'Connect professionally',
      icon: <User className="w-4 h-4" />,
      action: () => { 
        window.open('https://linkedin.com/in/david-quaye', '_blank'); 
        closeCommandPalette(); 
      },
      category: 'social',
      keywords: ['linkedin', 'professional', 'network', 'connect']
    },
    
    // Project shortcuts
    ...projects.slice(0, 8).map(project => ({
      id: `project-${project.id}`,
      title: project.title,
      subtitle: `${project.category} • ${project.year}`,
      icon: <Zap className="w-4 h-4" />,
      action: () => { 
        selectProject(project.id); 
      },
      category: 'projects' as const,
      keywords: [project.title.toLowerCase(), project.category, ...project.technologies.map(t => t.toLowerCase())]
    }))
  ];

  // Filter commands based on query
  useEffect(() => {
    if (!query.trim()) {
      setFilteredCommands(commands);
    } else {
      const filtered = commands.filter(command => {
        const searchText = query.toLowerCase();
        return (
          command.title.toLowerCase().includes(searchText) ||
          command.subtitle?.toLowerCase().includes(searchText) ||
          command.keywords.some(keyword => keyword.includes(searchText))
        );
      });
      setFilteredCommands(filtered);
    }
    setSelectedIndex(0);
  }, [query]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev < filteredCommands.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => 
            prev > 0 ? prev - 1 : filteredCommands.length - 1
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            filteredCommands[selectedIndex].action();
          }
          break;
        case 'Escape':
          e.preventDefault();
          closeCommandPalette();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex]);

  if (!isOpen) return null;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'navigation': return 'bg-blue-500/10 text-blue-400';
      case 'projects': return 'bg-green-500/10 text-green-400';
      case 'actions': return 'bg-purple-500/10 text-purple-400';
      case 'social': return 'bg-orange-500/10 text-orange-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-start justify-center pt-[15vh]">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-2xl mx-4 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center space-x-3 p-4 border-b border-gray-700">
          <div className="flex items-center space-x-2 text-gray-400">
            <Command className="w-5 h-5" />
            <span className="text-sm font-medium">Command Palette</span>
          </div>
          <div className="flex-1" />
          <div className="text-xs text-gray-500">
            <kbd className="px-2 py-1 bg-gray-800 rounded text-xs">ESC</kbd> to close
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-transparent text-white placeholder-gray-400 focus:outline-none text-lg"
          />
        </div>

        {/* Commands List */}
        <div className="max-h-96 overflow-y-auto">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No commands found</p>
              <p className="text-sm mt-1">Try searching for "projects", "contact", or "github"</p>
            </div>
          ) : (
            filteredCommands.map((command, index) => (
              <button
                key={command.id}
                onClick={command.action}
                className={`w-full flex items-center space-x-3 p-4 text-left transition-all duration-150 ${
                  index === selectedIndex
                    ? 'bg-green-600/20 border-r-2 border-green-400'
                    : 'hover:bg-gray-800/50'
                }`}
              >
                <div className={`p-2 rounded-lg ${getCategoryColor(command.category)}`}>
                  {command.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-white truncate">
                    {command.title}
                  </div>
                  {command.subtitle && (
                    <div className="text-sm text-gray-400 truncate">
                      {command.subtitle}
                    </div>
                  )}
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-700 bg-gray-800/50">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <kbd className="px-1.5 py-0.5 bg-gray-700 rounded">↑↓</kbd>
                <span>navigate</span>
              </span>
              <span className="flex items-center space-x-1">
                <kbd className="px-1.5 py-0.5 bg-gray-700 rounded">↵</kbd>
                <span>select</span>
              </span>
            </div>
            <span>{filteredCommands.length} commands</span>
          </div>
        </div>
      </div>
    </div>
  );
};
