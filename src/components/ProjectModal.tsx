import React, { useState } from 'react';
import { X, ExternalLink, Calendar, Clock, CheckCircle, Loader, ChevronLeft, ChevronRight, ZoomIn, Eye } from 'lucide-react';
import { Project } from '../types/project';

interface ProjectModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageFocused, setIsImageFocused] = useState(false);

  if (!isOpen) return null;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'in-progress':
        return <Loader className="w-4 h-4 text-yellow-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-400/10';
      case 'in-progress':
        return 'text-yellow-400 bg-yellow-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  const toggleImageFocus = () => {
    setIsImageFocused(!isImageFocused);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      if (isImageFocused) {
        setIsImageFocused(false);
      } else {
        onClose();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (isImageFocused) {
        setIsImageFocused(false);
      } else {
        onClose();
      }
    } else if (e.key === 'ArrowLeft') {
      prevImage();
    } else if (e.key === 'ArrowRight') {
      nextImage();
    }
  };

  return (
    <dialog 
      className="fixed inset-0 z-50 overflow-hidden bg-transparent backdrop:bg-transparent"
      open={isOpen}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Dynamic Background with Project Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
        style={{
          backgroundImage: `url(${project.images[currentImageIndex]})`,
          filter: 'blur(20px) brightness(0.3)',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-gray-900/85 to-black/90" />
      
      {/* Modal Content */}
      <div className={`relative h-full flex flex-col transition-all duration-500 ${
        isImageFocused ? 'md:justify-center' : ''
      }`}>
        
        {/* Header Bar */}
        <div className={`flex-shrink-0 p-4 md:p-6 transition-all duration-500 ${
          isImageFocused ? 'md:absolute md:top-0 md:left-0 md:right-0 md:z-20 md:bg-gradient-to-b md:from-black/80 md:to-transparent' : ''
        }`}>
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3 min-w-0 flex-1">
              <h1 id="modal-title" className="text-xl md:text-3xl font-bold text-white truncate">{project.title}</h1>
              <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm ${getStatusColor(project.status)} flex-shrink-0`}>
                {getStatusIcon(project.status)}
                <span className="capitalize hidden sm:inline">{project.status.replace('-', ' ')}</span>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center space-x-2 md:space-x-3">
              {project.images.length > 0 && (
                <button
                  onClick={toggleImageFocus}
                  className="p-2 md:p-3 bg-gray-800/80 hover:bg-gray-700/80 rounded-xl transition-all text-gray-300 hover:text-white backdrop-blur-sm"
                  title={isImageFocused ? "Show details" : "Focus on image"}
                >
                  {isImageFocused ? <Eye className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 md:p-3 bg-gray-800/80 hover:bg-red-600/80 rounded-xl transition-all text-gray-300 hover:text-white backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className={`flex-1 min-h-0 transition-all duration-500 ${
          isImageFocused ? 'md:flex md:items-center md:justify-center md:px-4' : 'flex flex-col md:flex-row'
        }`}>
          
          {/* Image Section */}
          <div className={`relative transition-all duration-500 ${
            isImageFocused 
              ? 'flex-1 h-full md:max-h-[80vh] md:max-w-[90vw]' 
              : 'flex-1 md:flex-[2] p-4 md:p-6'
          }`}>
            
            {/* Main Image Display */}
            <div className={`relative group transition-all duration-500 ${
              isImageFocused 
                ? 'h-full flex items-center justify-center' 
                : 'aspect-video md:aspect-auto md:h-full max-h-[50vh] md:max-h-none'
            }`}>
              {/* Main Image Wrapper */}
              <button
                className={`w-full h-full rounded-2xl overflow-hidden transition-all duration-500 ${
                  isImageFocused ? 'cursor-default' : 'cursor-pointer hover:scale-[1.02]'
                }`}
                onClick={!isImageFocused ? toggleImageFocus : undefined}
                disabled={isImageFocused}
                type="button"
              >
                <img
                  src={project.images[currentImageIndex]}
                  alt={`${project.title} view ${currentImageIndex + 1}`}
                  className={`transition-all duration-500 object-contain shadow-2xl ${
                    isImageFocused 
                      ? 'max-h-full max-w-full' 
                      : 'w-full h-full'
                  }`}
                />
              </button>
              
              {/* Image Navigation */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-black/60 hover:bg-black/80 rounded-full transition-all text-white backdrop-blur-sm"
                  >
                    <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-black/60 hover:bg-black/80 rounded-full transition-all text-white backdrop-blur-sm"
                  >
                    <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                  </button>
                </>
              )}
              
              {/* Image Counter */}
              {project.images.length > 1 && (
                <div className="absolute bottom-2 md:bottom-4 right-2 md:right-4 px-3 py-1.5 bg-black/60 text-white rounded-full text-sm backdrop-blur-sm">
                  {currentImageIndex + 1} / {project.images.length}
                </div>
              )}
              
              {/* Click to expand hint */}
              {!isImageFocused && (
                <div className="absolute inset-0 bg-black/0 hover:bg-black/10 rounded-2xl transition-all cursor-pointer flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="bg-black/80 px-4 py-2 rounded-full text-white text-sm backdrop-blur-sm">
                    <ZoomIn className="w-4 h-4 inline mr-2" />
                    Click to expand
                  </div>
                </div>
              )}
            </div>

            {/* Image Thumbnails */}
            {project.images.length > 1 && !isImageFocused && (
              <div className="mt-4 flex space-x-2 overflow-x-auto pb-2">
                {project.images.map((image, index) => (
                  <button
                    key={`${project.id}-thumb-${index}-${image.slice(-10)}`}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-12 md:w-20 md:h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentImageIndex
                        ? 'border-green-400 shadow-lg scale-105'
                        : 'border-gray-600 hover:border-gray-400 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Panel */}
          {!isImageFocused && (
            <div className="flex-1 md:flex-[1] p-4 md:p-6 overflow-y-auto">
              <div className="space-y-6">
                
                {/* Project Meta */}
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center space-x-2 text-gray-300">
                    <Calendar className="w-4 h-4 text-green-400" />
                    <span>{project.year}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${
                      project.category === 'software' ? 'from-blue-500 to-cyan-500' :
                      project.category === 'design' ? 'from-purple-500 to-pink-500' :
                      project.category === 'game' ? 'from-orange-500 to-red-500' :
                      'from-green-500 to-emerald-500'
                    }`} />
                    <span className="capitalize text-gray-300">{project.category}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-gray-800/30 p-4 md:p-6 rounded-2xl border border-gray-700/50 backdrop-blur-sm">
                  <h3 className="text-lg font-semibold text-green-300 mb-3 flex items-center">
                    <div className="w-1 h-6 bg-green-400 rounded-full mr-3"></div>
                    About This Project
                  </h3>
                  <p className="text-gray-300 leading-relaxed">{project.description}</p>
                </div>

                {/* Technologies */}
                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-4 flex items-center">
                    <div className="w-1 h-6 bg-green-400 rounded-full mr-3"></div>
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-gray-800/50 text-green-300 px-3 py-2 rounded-xl text-sm border border-green-600/30 backdrop-blur-sm hover:bg-gray-700/50 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white px-6 py-4 rounded-xl transition-all font-medium shadow-lg hover:shadow-green-500/25 hover:scale-105"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span>{project.category === 'design' ? 'View Design' : 'View Live'}</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-3 bg-gray-700/80 hover:bg-gray-600/80 text-white px-6 py-4 rounded-xl transition-all font-medium backdrop-blur-sm border border-gray-600/50 hover:border-gray-500/50"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      <span>View Code</span>
                    </a>
                  )}
                </div>

                {/* Design Project Hint */}
                {project.category === 'design' && (
                  <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-4 rounded-xl border border-purple-500/20 backdrop-blur-sm">
                    <h4 className="text-sm font-semibold text-purple-300 mb-2 flex items-center">
                      <Eye className="w-4 h-4 mr-2" />
                      Viewing Tips
                    </h4>
                    <p className="text-xs text-purple-200/80">
                      Click on the main image to enter focus mode for better viewing. Use arrow keys or navigation buttons to browse through different screens and design variations.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Image Focus Mode Info */}
        {isImageFocused && (
          <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8">
            <div className="bg-black/80 backdrop-blur-sm rounded-2xl p-4 max-w-md mx-auto text-center border border-gray-700/50">
              <h3 className="text-white font-semibold mb-1">{project.title}</h3>
              <p className="text-gray-300 text-sm mb-3">
                {currentImageIndex + 1} of {project.images.length} • {project.category}
              </p>
              <div className="flex justify-center space-x-2 text-xs text-gray-400">
                <span>ESC to exit</span>
                <span>•</span>
                <span>← → to navigate</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
};
