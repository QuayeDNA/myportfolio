import React, { useState, lazy, Suspense } from 'react';
import { Code, Palette, Gamepad2, GraduationCap, Command, Sparkles } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { DesignGalleryCard } from '../components/DesignGalleryCard';
import { ProjectModal } from '../components/ProjectModal';
import { CommandPalette } from '../components/CommandPalette';
import { ThemeSwitcher, Theme } from '../components/ThemeSwitcher';
import { projects, projectCategories } from '../constants/projectData';
import { Project } from '../types/project';
import { useCommandPalette } from '../hooks/useCommandPalette';

// Lazy load the heavy 3D component
const ProjectGlobe = lazy(() => import('../components/ProjectGlobe').then(module => ({ default: module.ProjectGlobe })));

// Loading fallback for the 3D globe
const GlobeLoadingFallback = () => (
  <div className="flex items-center justify-center h-64 bg-gray-800/50 rounded-xl border border-gray-700">
    <div className="text-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 mx-auto mb-3"></div>
      <p className="text-gray-400 text-sm">Loading 3D Project Globe...</p>
    </div>
  </div>
);

const iconMap = {
  Code,
  Palette,
  Gamepad2,
  GraduationCap,
};

export const ProjectsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('cyber-green');
  const [showGlobe, setShowGlobe] = useState(false);
  
  // Command palette hook
  const { isOpen: isCommandPaletteOpen, openCommandPalette, closeCommandPalette } = useCommandPalette();

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeTab);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleThemeChange = (theme: Theme) => {
    setCurrentTheme(theme.id);
  };

  const handleProjectSelectFromGlobe = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleNavigate = (path: string) => {
    // Navigation logic here if using React Router
    console.log('Navigate to:', path);
  };

  const handleProjectSelectFromPalette = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      setSelectedProject(project);
      setIsModalOpen(true);
    }
  };

  const getLayoutForCategory = (category: string) => {
    return category === 'design' ? 'masonry' : 'grid';
  };

  const getGridClasses = (category: string) => {
    if (category === 'design') {
      // Pinterest-style masonry layout for design projects
      return 'columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 lg:gap-6 space-y-4 lg:space-y-6';
    }
    return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6';
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 lg:mb-12">
        <div className="mb-6 lg:mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4 gap-4">
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">
                PROJECTS
              </h1>
              <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
              <p className="text-gray-300 text-sm md:text-base lg:text-lg max-w-2xl leading-relaxed">
                Explore my portfolio of work across software development, UI/UX design, 
                game development, and academic projects.
              </p>
            </div>
            
            {/* Enhanced Controls */}
            <div className="flex items-center justify-center lg:justify-end gap-2 lg:gap-3 flex-wrap lg:flex-nowrap">
              {/* Command Palette Trigger */}
              <button
                onClick={openCommandPalette}
                className="flex items-center space-x-1 lg:space-x-2 px-3 lg:px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl transition-all duration-300 text-gray-300 hover:text-white border border-gray-600 hover:border-gray-500 group text-sm"
                title="Open Command Palette (Ctrl+K)"
              >
                <Command className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="hidden md:inline lg:hidden xl:inline">Quick</span>
                <span className="hidden lg:inline xl:hidden">Actions</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 lg:px-2 lg:py-1 bg-gray-700 rounded text-xs">⌘K</kbd>
              </button>

              {/* 3D Globe Toggle */}
              <button
                onClick={() => setShowGlobe(!showGlobe)}
                className={`flex items-center space-x-1 lg:space-x-2 px-3 lg:px-4 py-2 rounded-xl transition-all duration-300 border text-sm ${
                  showGlobe 
                    ? 'bg-green-600 text-white border-green-500 shadow-lg' 
                    : 'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white border-gray-600 hover:border-gray-500'
                }`}
                title="Toggle 3D Project Globe"
              >
                <Sparkles className="w-4 h-4 lg:w-5 lg:h-5" />
                <span className="hidden md:inline lg:hidden xl:inline">3D</span>
                <span className="hidden lg:inline xl:hidden">View</span>
              </button>

              {/* Theme Switcher */}
              <ThemeSwitcher 
                currentTheme={currentTheme} 
                onThemeChange={handleThemeChange} 
              />
            </div>
          </div>
        </div>          {/* 3D Project Globe */}
          {showGlobe && (
            <div className="mb-8 lg:mb-12">
              <Suspense fallback={<GlobeLoadingFallback />}>
                <ProjectGlobe onProjectSelect={handleProjectSelectFromGlobe} />
              </Suspense>
            </div>
          )}

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {/* All Projects Button */}
            <button
              onClick={() => setActiveTab('all')}
              className={`group relative flex items-center py-3 rounded-xl transition-all duration-300 font-medium overflow-hidden ${
                activeTab === 'all'
                  ? 'bg-green-600 text-white shadow-lg px-4 sm:min-w-[140px]'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white px-4 sm:hover:min-w-[140px]'
              }`}
            >
              <span className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                {/* Mobile: Always show text for active, hide for inactive */}
                <span className={`whitespace-nowrap transition-all duration-300 sm:block ${
                  activeTab === 'all' 
                    ? 'block' 
                    : 'hidden sm:opacity-0 sm:-translate-x-2 sm:w-0 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 sm:group-hover:w-auto'
                }`}>
                  All Projects
                </span>
              </span>
              <span className={`text-xs px-2 py-1 rounded-full transition-all duration-300 ml-2 sm:absolute sm:right-3 ${
                activeTab === 'all' 
                  ? 'bg-green-500 text-white opacity-100' 
                  : 'bg-gray-700 text-gray-300 sm:opacity-0 sm:translate-x-2 sm:group-hover:opacity-100 sm:group-hover:translate-x-0'
              }`}>
                {projects.length}
              </span>
            </button>

            {/* Category Buttons */}
            {projectCategories.map((category) => {
              const IconComponent = iconMap[category.icon as keyof typeof iconMap];
              const categoryProjects = projects.filter(p => p.category === category.id);
              const isActive = activeTab === category.id;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`group relative flex items-center py-3 rounded-xl transition-all duration-300 font-medium overflow-hidden ${
                    isActive
                      ? `bg-gradient-to-r ${category.color} text-white shadow-lg px-4 sm:min-w-[160px]`
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white px-4 sm:hover:min-w-[160px]'
                  }`}
                >
                  <span className="flex items-center space-x-2">
                    <IconComponent className="w-5 h-5 flex-shrink-0" />
                    {/* Mobile: Always show text for active, hide for inactive */}
                    <span className={`whitespace-nowrap transition-all duration-300 sm:block ${
                      isActive 
                        ? 'block' 
                        : 'hidden sm:opacity-0 sm:-translate-x-2 sm:w-0 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 sm:group-hover:w-auto'
                    }`}>
                      {category.name}
                    </span>
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full transition-all duration-300 ml-2 sm:absolute sm:right-3 ${
                    isActive 
                      ? 'bg-white/20 text-white opacity-100' 
                      : 'bg-gray-700 text-gray-300 sm:opacity-0 sm:translate-x-2 sm:group-hover:opacity-100 sm:group-hover:translate-x-0'
                  }`}>
                    {categoryProjects.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Description */}
        {activeTab !== 'all' && (
          <div className="mb-8">
            {projectCategories
              .filter(cat => cat.id === activeTab)
              .map(category => (
                <div key={category.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                  <h2 className="text-xl font-semibold text-white mb-2">{category.name}</h2>
                  <p className="text-gray-300">{category.description}</p>
                </div>
              ))
            }
          </div>
        )}

        {/* Projects Grid */}
        {activeTab === 'all' ? (
          // For "All Projects" view, group by category
          <div className="space-y-12">
            {projectCategories.map((category) => {
              const categoryProjects = projects.filter(p => p.category === category.id);
              if (categoryProjects.length === 0) return null;
              
              const IconComponent = iconMap[category.icon as keyof typeof iconMap];
              
              return (
                <div key={category.id}>
                  <div className="flex items-center space-x-3 mb-6">
                    <IconComponent className="w-6 h-6 text-green-400" />
                    <h2 className="text-xl font-semibold text-white">{category.name}</h2>
                    <div className="flex-1 h-px bg-gray-700"></div>
                  </div>
                  
                  <div className={getGridClasses(category.id)}>
                    {categoryProjects.slice(0, 6).map((project) => {
                      if (category.id === 'design') {
                        return (
                          <div key={project.id} className="break-inside-avoid mb-4 lg:mb-6">
                            <DesignGalleryCard
                              project={project}
                              onClick={() => handleProjectClick(project)}
                            />
                          </div>
                        );
                      }
                      
                      return (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onClick={() => handleProjectClick(project)}
                          layout="grid"
                        />
                      );
                    })}
                  </div>
                  
                  {categoryProjects.length > 6 && (
                    <div className="text-center mt-6">
                      <button
                        onClick={() => setActiveTab(category.id)}
                        className="text-green-400 hover:text-green-300 transition-colors"
                      >
                        View all {category.name.toLowerCase()} ({categoryProjects.length}) →
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          // For specific category views
          <div className={getGridClasses(activeTab)}>
            {filteredProjects.map((project) => {
              // Use DesignGalleryCard for design projects, ProjectCard for others
              if (activeTab === 'design') {
                return (
                  <div key={project.id} className="break-inside-avoid mb-4 lg:mb-6">
                    <DesignGalleryCard
                      project={project}
                      onClick={() => handleProjectClick(project)}
                    />
                  </div>
                );
              }
              
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={() => handleProjectClick(project)}
                  layout={getLayoutForCategory(activeTab) as 'grid' | 'masonry'}
                />
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 text-lg mb-4">
              No projects found in this category yet.
            </div>
            <button
              onClick={() => setActiveTab('all')}
              className="text-green-400 hover:text-green-300 transition-colors"
            >
              View all projects →
            </button>
          </div>
        )}

        {/* Featured Projects Section */}
        {activeTab === 'all' && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-green-300 mb-8">Featured Projects</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects
                .filter(project => project.featured)
                .slice(0, 4)
                .map((project) => (
                  <ProjectCard
                    key={`featured-${project.id}`}
                    project={project}
                    onClick={() => handleProjectClick(project)}
                    layout="grid"
                  />
                ))
              }
            </div>
          </div>
        )}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}

      {/* Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={closeCommandPalette}
        onNavigate={handleNavigate}
        onProjectSelect={handleProjectSelectFromPalette}
      />
    </div>
  );
};
