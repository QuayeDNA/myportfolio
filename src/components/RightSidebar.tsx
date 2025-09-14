import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  User,
  GraduationCap,
  Briefcase,
  Code,
  Mail,
  FileText,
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
};

interface RightSidebarProps {
  isMobile?: boolean;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  isMobile = false,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  if (isMobile) {
    return (
      <div className="w-full bg-gray-800 border-t border-gray-700">
        <nav className="flex justify-around items-center py-2">
          {navigationItems.map((item) => {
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
        </nav>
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
