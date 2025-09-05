import React from 'react';

export const EducationPage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">EDUCATION</h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
        </div>

        {/* Education Timeline */}
        <div className="space-y-6 lg:space-y-8">
          <div className="flex">
            <div className="flex-shrink-0 w-3 h-3 lg:w-4 lg:h-4 bg-green-500 rounded-full mt-2 mr-4 lg:mr-6"></div>
            <div className="flex-1">
              <div className="bg-gray-800 p-4 lg:p-6 rounded-lg">
                <h3 className="text-lg lg:text-xl font-semibold text-green-300 mb-2">
                  HND INFORMATION TECHNOLOGY
                </h3>
                <p className="text-gray-300 mb-2 text-sm lg:text-base">TAKORADI TECHNICAL UNIVERSITY</p>
                <p className="text-xs lg:text-sm text-gray-400 mb-3 lg:mb-4">2021 - SEPT 2024 | Currently attending</p>
                <p className="text-gray-300 text-sm lg:text-base">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Focused on web development, 
                  database design, and software engineering principles.
                </p>
              </div>
            </div>
          </div>

          <div className="flex">
            <div className="flex-shrink-0 w-3 h-3 lg:w-4 lg:h-4 bg-green-500 rounded-full mt-2 mr-4 lg:mr-6"></div>
            <div className="flex-1">
              <div className="bg-gray-800 p-4 lg:p-6 rounded-lg">
                <h3 className="text-lg lg:text-xl font-semibold text-green-300 mb-2">
                  DIPLOMA IN I.C.T
                </h3>
                <p className="text-gray-300 mb-2 text-sm lg:text-base">PCK ICT TRAINING CENTRE</p>
                <p className="text-xs lg:text-sm text-gray-400 mb-3 lg:mb-4">2017 - 2019 | Completed</p>
                <p className="text-gray-300">
                  Comprehensive program covering computer fundamentals, programming basics, 
                  and digital literacy skills.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Relevant Courses */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6 text-green-300">RELEVANT COURSES</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-3">H.N.D</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Programming Languages (C++, Java, SQL, PHP, HTML, Stack)</li>
                <li>• Database Technologies</li>
                <li>• Computer Networking</li>
              </ul>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-white mb-3">DIPLOMA</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Frontend & Backend Skills</li>
                <li>• Web Development</li>
                <li>• Website Development</li>
                <li>• Graphics Design</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6 text-green-300">Certifications</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">React Developer</h3>
              <p className="text-gray-300 text-sm">FreeCodeCamp • 2023</p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">UI/UX Design</h3>
              <p className="text-gray-300 text-sm">Coursera • 2022</p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">JavaScript ES6+</h3>
              <p className="text-gray-300 text-sm">Udemy • 2023</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
