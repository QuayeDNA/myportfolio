import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  User,
  GraduationCap,
  Briefcase,
  Code,
  Mail,
  FileText,
  BookOpen,
  Menu,
  X,
} from "lucide-react";
import { navigationItems } from "../constants/data";

// Icon mapping
const iconMap = {
  User,
  GraduationCap,
  Briefcase,
  Code,
  Mail,
  FileText,
  BookOpen,
  Menu,
  X,
};

interface RightSidebarProps {
  isMobile?: boolean;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  isMobile = false,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false); // Close menu after navigation
  };

  // Define main navigation items (max 4)
  const mainNavItems = navigationItems.filter((item) =>
    ["profile", "projects", "experience", "contact"].includes(item.id)
  );

  // Define overflow items for hamburger menu
  const overflowNavItems = navigationItems.filter(
    (item) =>
      !["profile", "projects", "experience", "contact"].includes(item.id)
  );

  if (isMobile) {
    return (
      <div className="w-full bg-gray-800 border-t border-gray-700">
        {/* Main Navigation */}
        <nav className="flex justify-around items-center py-2">
          {mainNavItems.map((item) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap];
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                  isActive
                    ? "text-green-400 bg-gray-700"
                    : "text-gray-400 hover:text-white hover:bg-gray-700"
                }`}
                title={item.label}
              >
                <IconComponent size={20} />
                <span className="text-xs mt-1 text-center leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              isMenuOpen
                ? "text-green-400 bg-gray-700"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
            title="More Options"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            <span className="text-xs mt-1 text-center leading-tight">More</span>
          </button>
        </nav>

        {/* Hamburger Menu Overlay */}
        {isMenuOpen && (
          <div className="absolute bottom-full left-0 right-0 bg-gray-800 border-t border-gray-700 shadow-lg">
            <div className="flex flex-col py-2">
              {overflowNavItems.map((item) => {
                const IconComponent =
                  iconMap[item.icon as keyof typeof iconMap];
                const isActive = location.pathname === item.path;

                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavigation(item.path)}
                    className={`flex items-center space-x-3 px-4 py-3 transition-colors ${
                      isActive
                        ? "text-green-400 bg-gray-700"
                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                    }`}
                  >
                    <IconComponent size={20} />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center py-8">
      <nav className="flex flex-col space-y-6">
        {navigationItems.map((item) => {
          const IconComponent = iconMap[item.icon as keyof typeof iconMap];
          const isActive = location.pathname === item.path;

          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => handleNavigation(item.path)}
                className={`
                  p-3 rounded-xl transition-all duration-200 
                  ${
                    isActive
                      ? "bg-green-600 text-white shadow-lg"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white"
                  }
                `}
                title={item.tooltip}
              >
                <IconComponent size={24} />
              </button>

              {/* Tooltip */}
              <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                {item.tooltip}
                <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );
};
