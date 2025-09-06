import React from 'react';
import { GraduationCap, Award, BookOpen, Code, Palette, Database, Globe } from 'lucide-react';

export const EducationPage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-5xl mx-auto">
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
                <p className="text-gray-300 mb-2 text-sm lg:text-base">TAKORADI TECHNICAL UNIVERSITY (TTU)</p>
                <p className="text-xs lg:text-sm text-gray-400 mb-3 lg:mb-4">2021 - Present | Currently pursuing degree</p>
                <p className="text-gray-300 text-sm lg:text-base">
                  Currently pursuing my degree in Information Technology at TTU, focusing on advanced 
                  programming concepts, software engineering, database management, and modern web technologies.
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
                <p className="text-gray-300 mb-2 text-sm lg:text-base">PCN ICT TRAINING CENTRE, ACCRA GHANA</p>
                <p className="text-xs lg:text-sm text-gray-400 mb-3 lg:mb-4">2017 - 2019 | Completed</p>
                <p className="text-gray-300 text-sm lg:text-base">
                  The beginning of my professional journey with computer programming and graphics. 
                  Comprehensive program covering HTML, CSS, JavaScript, PHP, and graphic design with Inkscape.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Relevant Courses */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6 text-green-300">RELEVANT COURSES</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg border border-slate-700">
              <div className="flex items-center mb-4">
                <GraduationCap className="w-6 h-6 text-green-400 mr-3" />
                <h3 className="text-lg font-semibold text-white">HND Information Technology</h3>
              </div>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <Code className="w-4 h-4 text-green-400 mr-2" />
                  Programming Languages (C++, Java, Python)
                </li>
                <li className="flex items-center">
                  <Database className="w-4 h-4 text-green-400 mr-2" />
                  Database Technologies & SQL
                </li>
                <li className="flex items-center">
                  <Globe className="w-4 h-4 text-green-400 mr-2" />
                  Computer Networking & Web Technologies
                </li>
                <li className="flex items-center">
                  <BookOpen className="w-4 h-4 text-green-400 mr-2" />
                  Software Engineering Principles
                </li>
              </ul>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg border border-slate-700">
              <div className="flex items-center mb-4">
                <Award className="w-6 h-6 text-green-400 mr-3" />
                <h3 className="text-lg font-semibold text-white">DIPLOMA I.C.T</h3>
              </div>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <Code className="w-4 h-4 text-green-400 mr-2" />
                  HTML, CSS & JavaScript
                </li>
                <li className="flex items-center">
                  <Database className="w-4 h-4 text-green-400 mr-2" />
                  PHP & Backend Development
                </li>
                <li className="flex items-center">
                  <Palette className="w-4 h-4 text-green-400 mr-2" />
                  Graphics Design with Inkscape
                </li>
                <li className="flex items-center">
                  <Globe className="w-4 h-4 text-green-400 mr-2" />
                  Web Development Fundamentals
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6 text-green-300">Certifications</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 p-6 rounded-lg text-center border border-slate-700 hover:border-green-500/50 transition-colors">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Angular Developer</h3>
              <p className="text-gray-300 text-sm">Codecademy • 2024</p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg text-center border border-slate-700 hover:border-green-500/50 transition-colors">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AWS Cloud Practitioner</h3>
              <p className="text-gray-300 text-sm">Amazon Web Services • 2025</p>
              <p className="text-green-400 text-xs mt-1">Certified</p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg text-center border border-slate-700 hover:border-green-500/50 transition-colors">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">UX/UI & JavaScript</h3>
              <p className="text-gray-300 text-sm">Comprehensive Course • 2023</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
