import React from 'react';
import { Building2, GraduationCap, Code, Users, Calendar, MapPin, CheckCircle } from 'lucide-react';

export const ExperiencePage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">WORK EXPERIENCE</h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
        </div>

        <div className="space-y-6 lg:space-y-8">
          {/* Teaching Assistant at IPMC */}
          <div className="bg-gray-800 p-4 lg:p-6 rounded-lg border border-gray-700 hover:border-green-500/30 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-green-500/10 p-2 rounded-lg">
                <GraduationCap className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg lg:text-xl font-semibold text-green-300 mb-1">Teaching Assistant</h3>
                <div className="flex flex-wrap items-center gap-3 text-gray-300 mb-2">
                  <div className="flex items-center gap-1">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="text-sm lg:text-base">IPMC Training Center</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm lg:text-base">Accra, Ghana</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-xs lg:text-sm text-gray-400">2021 - 2022</span>
                </div>
              </div>
            </div>
            <ul className="text-gray-300 space-y-2 text-sm lg:text-base ml-11">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Assisted in Software Engineering classes as Teaching Assistant</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Performed all duties and responsibilities of a TA</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Supported students with practical assignments and projects</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Helped facilitate learning in software engineering concepts</span>
              </li>
            </ul>
          </div>

          {/* Frontend Angular Developer at Amalitech */}
          <div className="bg-gray-800 p-4 lg:p-6 rounded-lg border border-gray-700 hover:border-green-500/30 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-green-500/10 p-2 rounded-lg">
                <Code className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg lg:text-xl font-semibold text-green-300 mb-1">Frontend Angular Developer</h3>
                <div className="flex flex-wrap items-center gap-3 text-gray-300 mb-2">
                  <div className="flex items-center gap-1">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="text-sm lg:text-base">Amalitech Ghana</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm lg:text-base">Ghana</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-xs lg:text-sm text-gray-400">2024 - August 2025</span>
                </div>
              </div>
            </div>
            <ul className="text-gray-300 space-y-2 text-sm lg:text-base ml-11">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Developed frontend applications using Angular framework</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Worked on multiple projects with diverse requirements</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Actively participated in Scrum processes and Agile methodologies</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Collaborated with cross-functional teams to deliver quality solutions</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Contributed to code reviews and best practices implementation</span>
              </li>
            </ul>
          </div>

          {/* Current Freelancer */}
          <div className="bg-gray-800 p-4 lg:p-6 rounded-lg border border-gray-700 hover:border-green-500/30 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-green-500/10 p-2 rounded-lg">
                <Users className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg lg:text-xl font-semibold text-green-300 mb-1">Freelance Developer & Designer</h3>
                <div className="flex flex-wrap items-center gap-3 text-gray-300 mb-2">
                  <div className="flex items-center gap-1">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="text-sm lg:text-base">Independent Contractor</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm lg:text-base">Remote/Global</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-xs lg:text-sm text-gray-400">August 2025 - Present</span>
                </div>
              </div>
            </div>
            <ul className="text-gray-300 space-y-2 text-sm lg:text-base ml-11">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Working on diverse projects leveraging my comprehensive skill set</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Providing full-stack development services (Frontend, Backend, UI/UX)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Offering graphic design and game development solutions</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Managing multiple client projects simultaneously</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Building long-term client relationships through quality delivery</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6 text-green-300 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-green-400" />
            VOLUNTEER EXPERIENCE
          </h2>
          <div className="bg-gray-800 p-4 lg:p-6 rounded-lg border border-gray-700 hover:border-green-500/30 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-green-500/10 p-2 rounded-lg">
                <Users className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg lg:text-xl font-semibold text-green-300 mb-1">Teaching Assistant</h3>
                <div className="flex flex-wrap items-center gap-3 text-gray-300 mb-2">
                  <div className="flex items-center gap-1">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="text-sm lg:text-base">Graphic Design for Kids Seminar</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm lg:text-base">JamesTowne, Accra</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-xs lg:text-sm text-gray-400">Volunteer</span>
                </div>
              </div>
            </div>
            <ul className="text-gray-300 space-y-2 text-sm lg:text-base ml-11">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Teaching children about basic design principles</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Mentoring beginners in design fundamentals</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Assisting tutors in troubleshooting technical issues</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
