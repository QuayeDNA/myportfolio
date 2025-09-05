import React from 'react';

export const ProfilePage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">PROFILE</h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
        </div>

        {/* About Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8 lg:mb-12">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold mb-3 lg:mb-4 text-green-300">About Me</h2>
            <p className="text-gray-300 leading-relaxed mb-3 lg:mb-4 text-sm lg:text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis 
              nostrud exercitation ullamco laboris.
            </p>
            <p className="text-gray-300 leading-relaxed text-sm lg:text-base">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore 
              eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
            </p>
          </div>
          
          <div>
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
              alt="Workspace"
              className="rounded-lg shadow-lg w-full h-48 md:h-56 lg:h-64 object-cover"
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6 mb-8 lg:mb-12">
          <div className="bg-gray-800 p-3 md:p-4 lg:p-6 rounded-lg text-center">
            <div className="text-xl md:text-2xl lg:text-3xl font-bold text-green-400 mb-1 lg:mb-2">5+</div>
            <div className="text-gray-300 text-xs md:text-sm">Years Experience</div>
          </div>
          <div className="bg-gray-800 p-3 md:p-4 lg:p-6 rounded-lg text-center">
            <div className="text-xl md:text-2xl lg:text-3xl font-bold text-green-400 mb-1 lg:mb-2">50+</div>
            <div className="text-gray-300 text-xs md:text-sm">Projects Completed</div>
          </div>
          <div className="bg-gray-800 p-3 md:p-4 lg:p-6 rounded-lg text-center">
            <div className="text-xl md:text-2xl lg:text-3xl font-bold text-green-400 mb-1 lg:mb-2">30+</div>
            <div className="text-gray-300 text-xs md:text-sm">Happy Clients</div>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">10+</div>
            <div className="text-gray-300 text-sm">Technologies</div>
          </div>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 text-green-300">What I Do</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="w-12 h-12 bg-green-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">UI/UX Design</h3>
              <p className="text-gray-300 text-sm">
                Creating intuitive and beautiful user interfaces with great user experience.
              </p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="w-12 h-12 bg-green-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Frontend Development</h3>
              <p className="text-gray-300 text-sm">
                Building responsive and interactive web applications using modern technologies.
              </p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="w-12 h-12 bg-green-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Graphic Design</h3>
              <p className="text-gray-300 text-sm">
                Designing visual content for branding, marketing, and digital media.
              </p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <div className="w-12 h-12 bg-green-600 rounded-lg mb-4 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">Game Development</h3>
              <p className="text-gray-300 text-sm">
                Creating engaging games and interactive experiences using Unity, Godot, and GDevelop.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
