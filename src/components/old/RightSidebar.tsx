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
import { useSiteDataContext } from "../../contexts/old/SiteDataContext";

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
  const { navigationItems } = useSiteDataContext();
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
      <nav
        className="w-full bg-gray-800 border-t border-gray-700"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Main Navigation */}
        <div className="flex justify-around items-center py-2">
          {mainNavItems.map((item) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap];
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`flex flex-col items-center p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-gray-800 ${
                  isActive
                    ? "text-green-400 bg-gray-700"
                    : "text-gray-400 hover:text-white hover:bg-gray-700"
                }`}
                aria-label={`Navigate to ${item.label} ${
                  isActive ? "(current page)" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
                type="button"
              >
                <IconComponent size={20} aria-hidden="true" />
                <span className="text-xs mt-1 text-center leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}

          {/* Hamburger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-gray-800 ${
              isMenuOpen
                ? "text-green-400 bg-gray-700"
                : "text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-menu"
            type="button"
          >
            {isMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
            <span className="text-xs mt-1 text-center leading-tight">More</span>
          </button>
        </div>

        {/* Hamburger Menu Overlay */}
        {isMenuOpen && (
          <div
            id="mobile-navigation-menu"
            className="absolute bottom-full left-0 right-0 bg-gray-800 border-t border-gray-700 shadow-lg"
            role="menu"
            aria-label="Additional navigation options"
          >
            <div className="flex flex-col py-2">
              {overflowNavItems.map((item) => {
                const IconComponent =
                  iconMap[item.icon as keyof typeof iconMap];
                const isActive = location.pathname === item.path;

                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavigation(item.path)}
                    className={`flex items-center space-x-3 px-4 py-3 transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-gray-800 ${
                      isActive
                        ? "text-green-400 bg-gray-700"
                        : "text-gray-300 hover:text-white hover:bg-gray-700"
                    }`}
                    role="menuitem"
                    aria-label={`Navigate to ${item.label} ${
                      isActive ? "(current page)" : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    type="button"
                  >
                    <IconComponent size={20} aria-hidden="true" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    );
  }

  return (
    <nav
      className="w-full h-full flex flex-col items-center py-8"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex flex-col space-y-6">
        {navigationItems.map((item) => {
          const IconComponent = iconMap[item.icon as keyof typeof iconMap];
          const isActive = location.pathname === item.path;

          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => handleNavigation(item.path)}
                className={`
                  p-3 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-gray-900
                  ${
                    isActive
                      ? "bg-green-600 text-white shadow-lg"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white"
                  }
                `}
                aria-label={`Navigate to ${item.label} ${
                  isActive ? "(current page)" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
                type="button"
              >
                <IconComponent size={24} aria-hidden="true" />
              </button>

              {/* Tooltip */}
              <div
                className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
                role="tooltip"
                aria-hidden="true"
              >
                {item.tooltip}
                <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
};
