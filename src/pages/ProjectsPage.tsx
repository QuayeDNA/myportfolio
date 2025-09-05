import React from 'react';

export const ProjectsPage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">PROJECTS</h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {[1, 2, 3, 4, 5, 6].map((project) => (
            <div key={project} className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform duration-200">
              <img
                src={`https://images.unsplash.com/photo-${1550000000000 + project * 1000000}?w=400&h=250&fit=crop`}
                alt={`Project ${project}`}
                className="w-full h-40 md:h-44 lg:h-48 object-cover"
              />
              <div className="p-4 lg:p-6">
                <h3 className="text-lg lg:text-xl font-semibold text-white mb-2">Project {project}</h3>
                <p className="text-gray-300 text-sm mb-3 lg:mb-4 line-clamp-3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
                </p>
                <div className="flex flex-wrap gap-1.5 lg:gap-2 mb-3 lg:mb-4">
                  <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">React</span>
                  <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">TypeScript</span>
                  <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">Tailwind</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 sm:space-x-2">
                  <button className="bg-green-600 hover:bg-green-700 text-white px-3 lg:px-4 py-2 rounded text-sm transition-colors flex-1 sm:flex-none">
                    Live Demo
                  </button>
                  <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 lg:px-4 py-2 rounded text-sm transition-colors flex-1 sm:flex-none">
                    GitHub
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 lg:mt-12">
          <h2 className="text-xl md:text-2xl font-semibold mb-4 lg:mb-6 text-green-300">ACADEMIC PROJECTS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            <div className="bg-gray-800 p-4 lg:p-6 rounded-lg">
              <h3 className="text-lg lg:text-xl font-semibold text-white mb-2">Campus Guide Software</h3>
              <p className="text-gray-300 mb-3 lg:mb-4 text-sm lg:text-base">
                A software application built to navigate students and staff around the campus.
              </p>
              <p className="text-sm text-gray-400 mb-4">Currently in Development stages</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">Java</span>
                <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">MySQL</span>
                <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">JavaFX</span>
              </div>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-white mb-2">2D Puzzle Game</h3>
              <p className="text-gray-300 mb-4">
                A 2D puzzle platformer game with pixel art graphics and engaging gameplay mechanics.
              </p>
              <p className="text-sm text-gray-400 mb-4">Personal Project</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">Unity</span>
                <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">C#</span>
                <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">Aseprite</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
