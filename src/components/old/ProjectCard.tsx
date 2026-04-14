import React from "react";
import { Calendar, ExternalLink, Github, Star } from "lucide-react";
import { Project } from "../../types/project";
import { LazyImage } from "./LazyImage";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  layout?: "grid" | "masonry";
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onClick,
  layout = "grid",
}) => {
  const getAspectRatio = () => {
    if (layout === "masonry" && project.category === "design") {
      switch (project.orientation) {
        case "portrait":
          return "aspect-[3/4]";
        case "landscape":
          return "aspect-[4/3]";
        case "square":
          return "aspect-square";
        default:
          return "aspect-[4/3]";
      }
    }
    return "aspect-[4/3]"; // Default for grid layout
  };

  const getGridSpan = () => {
    if (layout === "masonry" && project.category === "design") {
      switch (project.orientation) {
        case "portrait":
          return "md:col-span-1 md:row-span-2";
        case "square":
          return "md:col-span-1 md:row-span-1";
        default:
          return "md:col-span-2 md:row-span-1";
      }
    }
    return "";
  };

  return (
    <button
      className={`group cursor-pointer bg-gray-800 rounded-xl overflow-hidden hover:transform hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl border border-gray-700 hover:border-green-500/50 ${getGridSpan()} text-left w-full`}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className={`relative overflow-hidden ${getAspectRatio()}`}>
        <LazyImage
          src={project.images[0]}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Featured Badge - More compact on mobile */}
        {project.featured && (
          <div className="absolute top-1.5 md:top-3 left-1.5 md:left-3 bg-yellow-500 text-black px-1.5 md:px-2 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-bold flex items-center space-x-0.5 md:space-x-1">
            <Star className="w-2 h-2 md:w-3 md:h-3 fill-current" />
            <span className="hidden md:inline">Featured</span>
          </div>
        )}

        {/* Status Badge - More compact on mobile */}
        <div className="absolute top-1.5 md:top-3 right-1.5 md:right-3">
          <div
            className={`px-1.5 md:px-2 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-medium ${
              project.status === "completed"
                ? "bg-green-500 text-white"
                : project.status === "in-progress"
                ? "bg-yellow-500 text-black"
                : "bg-gray-500 text-white"
            }`}
          >
            {project.status === "in-progress" ? "In Progress" : project.status}
          </div>
        </div>

        {/* Quick Action Buttons - Smaller on mobile */}
        <div className="absolute bottom-1.5 md:bottom-3 right-1.5 md:right-3 flex space-x-1 md:space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.liveUrl && (
            <div className="bg-green-600 p-1.5 md:p-2 rounded-full hover:bg-green-700 transition-colors">
              <ExternalLink className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
          )}
          {project.githubUrl && (
            <div className="bg-gray-700 p-1.5 md:p-2 rounded-full hover:bg-gray-600 transition-colors">
              <Github className="w-3 h-3 md:w-4 md:h-4 text-white" />
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-2 md:p-4 lg:p-6">
        <div className="flex items-center justify-between mb-1 md:mb-2">
          <div className="flex items-center space-x-1 md:space-x-2 text-[10px] md:text-xs text-gray-400">
            <Calendar className="w-2 h-2 md:w-3 md:h-3" />
            <span>{project.year}</span>
          </div>
          <div
            className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${
              project.category === "software"
                ? "bg-blue-500"
                : project.category === "design"
                ? "bg-purple-500"
                : project.category === "game"
                ? "bg-orange-500"
                : "bg-green-500"
            }`}
          />
        </div>

        <h3 className="text-sm md:text-lg lg:text-xl font-semibold text-white mb-1 md:mb-2 group-hover:text-green-300 transition-colors line-clamp-2">
          {project.title}
        </h3>

        <p className="text-gray-300 text-xs md:text-sm lg:text-base mb-2 md:mb-4 line-clamp-2 md:line-clamp-2 hidden md:block">
          {project.shortDescription}
        </p>

        {/* Technologies - Responsive display */}
        <div className="flex flex-wrap gap-1 md:gap-1.5 mb-2 md:mb-4">
          {project.technologies.slice(0, 2).map((tech) => (
            <span
              key={tech}
              className="bg-gray-700 text-green-300 px-1.5 md:px-2 py-0.5 md:py-1 rounded text-[10px] md:text-xs"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 2 && (
            <span className="bg-gray-700 text-gray-400 px-1.5 md:px-2 py-0.5 md:py-1 rounded text-[10px] md:text-xs">
              +{project.technologies.length - 2}
            </span>
          )}
        </div>

        {/* Click to view more - Hidden on mobile to save space */}
        <div className="text-green-400 text-xs md:text-sm font-medium group-hover:text-green-300 transition-colors hidden md:block">
          Click to view details →
        </div>
      </div>
    </button>
  );
};
