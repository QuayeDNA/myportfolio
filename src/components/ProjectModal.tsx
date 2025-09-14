import React from "react";
import {
  X,
  ExternalLink,
  Github,
  Calendar,
  Clock,
  CheckCircle,
  Loader,
} from "lucide-react";
import { Project } from "../types/project";
import { ImageCarousel } from "./ImageCarousel";
import { StructuredData } from "./StructuredData";

interface ProjectModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case "in-progress":
        return <Loader className="w-4 h-4 text-yellow-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-400 bg-green-400/10";
      case "in-progress":
        return "text-yellow-400 bg-yellow-400/10";
      default:
        return "text-gray-400 bg-gray-400/10";
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-2 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-gray-900 rounded-lg sm:rounded-2xl w-full max-w-sm sm:max-w-6xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden shadow-2xl border border-gray-700 flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-700 flex-shrink-0">
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
            <h2 className="text-lg sm:text-2xl font-bold text-white truncate">
              {project.title}
            </h2>
            <div
              className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getStatusColor(
                project.status
              )} flex-shrink-0`}
            >
              {getStatusIcon(project.status)}
              <span className="capitalize hidden sm:inline">
                {project.status.replace("-", " ")}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg flex-shrink-0 touch-manipulation"
          >
            <X size={20} className="sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex flex-col md:grid md:grid-cols-2 flex-1 min-h-0">
          {/* Images Panel */}
          <div className="flex-shrink-0 p-4 sm:p-6 md:border-r border-gray-700 bg-gray-950/50 overflow-y-auto">
            <ImageCarousel
              images={project.images}
              projectTitle={project.title}
            />
          </div>

          {/* Details Panel */}
          <div className="p-4 sm:p-6 overflow-y-auto flex-1">
            <div className="space-y-4 sm:space-y-6">
              {/* Project Meta */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0 text-sm text-gray-400">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{project.year}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div
                    className={`w-3 h-3 rounded-full bg-gradient-to-r ${
                      project.category === "software"
                        ? "from-blue-500 to-cyan-500"
                        : project.category === "design"
                        ? "from-purple-500 to-pink-500"
                        : project.category === "game"
                        ? "from-orange-500 to-red-500"
                        : "from-green-500 to-emerald-500"
                    }`}
                  />
                  <span className="capitalize">{project.category}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-green-300 mb-3">
                  About This Project
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-green-300 mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-800 text-green-300 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm border border-green-600/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg transition-colors font-medium text-sm sm:text-base touch-manipulation"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>
                      {project.category === "design"
                        ? "View Design"
                        : "View Live"}
                    </span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 bg-gray-700 hover:bg-gray-600 active:bg-gray-800 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg transition-colors font-medium text-sm sm:text-base touch-manipulation"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Code</span>
                  </a>
                )}
              </div>

              {/* Additional Info for Design Projects */}
              {project.category === "design" && (
                <div className="bg-gray-800/50 p-3 sm:p-4 rounded-lg border border-gray-700">
                  <h4 className="text-sm font-semibold text-green-300 mb-2">
                    Design Details
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-400">
                    Navigate through the images above to see different screens,
                    mockups, and design variations. Each image showcases
                    different aspects of the design process and final
                    implementation.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Structured Data for Individual Project */}
      <StructuredData
        type="project"
        data={{
          name: project.title,
          description: project.description,
          image:
            project.images?.[0] ||
            "https://quayedna-portfolio.vercel.app/assets/profile.png",
          dateCreated: project.year,
          author: {
            name: "David Quaye",
            url: "https://quayedna-portfolio.vercel.app",
          },
          url: `https://quayedna-portfolio.vercel.app/projects/${project.id}`,
          category: project.category,
          technologies: project.technologies?.join(", ") || "",
          status: project.status,
        }}
      />
    </div>
  );
};
