import React from 'react';

export const ExperiencePage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">WORK EXPERIENCE</h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
        </div>

        <div className="space-y-6 lg:space-y-8">
          <div className="bg-gray-800 p-4 lg:p-6 rounded-lg">
            <h3 className="text-lg lg:text-xl font-semibold text-green-300 mb-2">Teaching Assistant</h3>
            <p className="text-gray-300 mb-2 text-sm lg:text-base">IPMC Training Center, Accra - Ghana</p>
            <p className="text-xs lg:text-sm text-gray-400 mb-3 lg:mb-4">August 2024 - January 2025</p>
            <ul className="text-gray-300 space-y-1 text-sm lg:text-base">
              <li>• Teaching Beginners</li>
              <li>• Training Assistants</li>
              <li>• Assisting Students during practical</li>
            </ul>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-300 mb-2">Freelancer (UI/UX and Graphic Designing)</h3>
            <p className="text-gray-300 mb-2">Currently</p>
            <p className="text-sm text-gray-400 mb-4">2020 - Present</p>
            <ul className="text-gray-300 space-y-1">
              <li>• Designing user interfaces for web and mobile applications</li>
              <li>• Creating brand identities and marketing materials</li>
              <li>• Collaborating with clients to understand their design needs</li>
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6 text-green-300">VOLUNTEER EXPERIENCE</h2>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-green-300 mb-2">Teaching Assistant</h3>
            <p className="text-gray-300 mb-2">Graphic Design for Kids Seminar - JamesTowne, Accra</p>
            <p className="text-sm text-gray-400 mb-4">Volunteer</p>
            <ul className="text-gray-300 space-y-1">
              <li>• Teaching children about basic design</li>
              <li>• Teaching beginners</li>
              <li>• Assisting tutors in troubleshooting issues</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
