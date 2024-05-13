import React from 'react';
import { FiHome, FiUser, FiBriefcase, FiMail, FiSettings } from 'react-icons/fi';

const Sidebar = () => {
  return (
    <div className="bg-gray-800 h-screen w-16 flex flex-col justify-between">
      {/* Logo */}
      <div className="flex items-center justify-center py-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-white"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM7.378 9.472A1 1 0 1 1 6 8h3.586l-1.293-1.293a1 1 0 0 1 1.414-1.414l3 3a1 1 0 0 1 0 1.414l-3 3a1 1 0 1 1-1.414-1.414L9.586 10H6a1 1 0 0 1-1-1z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      {/* Links */}
      <div className="flex flex-col items-center">
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiHome size={24} />
        </a>
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiUser size={24} />
        </a>
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiBriefcase size={24} />
        </a>
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiMail size={24} />
        </a>
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiSettings size={24} />
        </a>
      </div>
      {/* Footer */}
      <div className="flex items-center justify-center py-4">
        {/* Footer content here */}
      </div>
    </div>
  );
};

export default Sidebar;
