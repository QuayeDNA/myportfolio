import React from "react";
import {
  Building2,
  GraduationCap,
  Code,
  Users,
  Calendar,
  MapPin,
  CheckCircle,
  Briefcase,
  Award,
} from "lucide-react";

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
  icon: React.ReactNode;
  type: "work" | "volunteer";
  isCurrent?: boolean;
}

export const ExperiencePage: React.FC = () => {
  // Experience data synchronized with ResumePage.tsx (source of truth)
  const experiences: ExperienceItem[] = [
    {
      title: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      location: "Ghana (Remote)",
      duration: "2025 - Present",
      responsibilities: [
        "Developed 10+ responsive web applications using React.js and Angular serving 500+ users",
        "Built Campus Guide mobile app with React Native for TTU, achieving 95% user satisfaction",
        "Increased application performance by 40% through optimization and code refactoring",
        "Implemented RESTful APIs and database solutions reducing data retrieval time by 60%",
        "Created UI/UX designs for 8+ projects resulting in 25% increase in user engagement",
      ],
      icon: <Code className="w-5 h-5" />,
      type: "work",
      isCurrent: true,
    },
    {
      title: "Frontend Developer",
      company: "Amalitech Ghana",
      location: "Takoradi, Ghana",
      duration: "2024 - 2025",
      responsibilities: [
        "Worked largely on front-end using Angular, React, and various CMS tools",
        "Developed responsive user interfaces and optimized web applications for performance",
        "Implemented best practices for accessibility and SEO",
        "Collaborated with cross-functional teams to deliver high-quality web solutions",
      ],
      icon: <Briefcase className="w-5 h-5" />,
      type: "work",
    },
    {
      title: "Teaching Assistant, Software Engineering",
      company: "IPMC",
      location: "Accra, Ghana",
      duration: "2022 - 2023",
      responsibilities: [
        "Mentored 50+ students in software engineering principles improving success rate by 25%",
        "Provided technical guidance on frontend and backend development concepts",
        "Graded assignments and conducted code reviews for programming projects",
        "Assisted with curriculum development for React.js and Node.js courses",
      ],
      icon: <GraduationCap className="w-5 h-5" />,
      type: "work",
    },
    {
      title: "Graphic Design Teaching Assistant",
      company: "Kids Seminar Program",
      location: "Accra, Ghana",
      duration: "2021 - 2022",
      responsibilities: [
        "Taught 30+ children basic graphic design principles using Adobe Creative Suite",
        "Developed engaging educational materials increasing student retention by 40%",
        "Supervised design projects and provided constructive feedback",
        "Collaborated with instructors to improve teaching methodologies",
      ],
      icon: <Users className="w-5 h-5" />,
      type: "volunteer",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4 md:px-6 lg:px-8 pb-20 lg:pb-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
            Professional <span className="text-green-400">Journey</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            From teaching assistant to freelance full-stack developer - a
            timeline of my professional growth in software development,
            education, and digital innovation
          </p>
          <div className="w-24 h-1 bg-green-500 mx-auto mt-6"></div>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-green-400 to-green-600 transform md:-translate-x-0.5"></div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={`${experience.company}-${experience.title}`}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-green-500 border-4 border-gray-800 rounded-full transform md:-translate-x-2 z-10 shadow-lg">
                  {experience.isCurrent && (
                    <div className="absolute inset-0 bg-green-400 rounded-full animate-ping"></div>
                  )}
                </div>

                {/* Content Card */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-green-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/10 group">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className={`p-3 rounded-lg ${
                          experience.type === "work"
                            ? "bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20"
                            : "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20"
                        } transition-colors duration-300`}
                      >
                        {experience.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                          <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-green-300 transition-colors">
                            {experience.title}
                          </h3>
                          <div className="flex items-center gap-2">
                            {experience.isCurrent && (
                              <span className="px-3 py-1 bg-green-500/20 text-green-300 text-xs font-semibold rounded-full border border-green-500/30">
                                Current
                              </span>
                            )}
                            <span
                              className={`px-3 py-1 text-xs font-semibold rounded-full border ${
                                experience.type === "work"
                                  ? "bg-blue-500/20 text-blue-300 border-blue-500/30"
                                  : "bg-purple-500/20 text-purple-300 border-purple-500/30"
                              }`}
                            >
                              {experience.type === "work"
                                ? "Professional"
                                : "Volunteer"}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-gray-300 mb-3">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">
                              {experience.company}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span>{experience.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">
                              {experience.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <div className="space-y-3">
                      <h4 className="text-green-400 font-semibold text-sm uppercase tracking-wide mb-3">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-2">
                        {experience.responsibilities.map(
                          (responsibility, respIndex) => (
                            <li
                              key={`${experience.title}-resp-${respIndex}`}
                              className="flex items-start gap-3 text-gray-300 group-hover:text-gray-200 transition-colors"
                            >
                              <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-sm leading-relaxed">
                                {responsibility}
                              </span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Achievement Badge */}
                    {experience.isCurrent && (
                      <div className="mt-4 pt-4 border-t border-gray-700">
                        <div className="flex items-center gap-2 text-green-300">
                          <Award className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            Currently Active Role
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-12 flex-shrink-0"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready for Your Next Project
            </h3>
            <p className="text-gray-300 mb-6">
              As a freelance full-stack developer with 3+ years of experience,
              I'm available for new opportunities. Let's discuss how I can help
              bring your vision to life with modern web technologies.
            </p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300 shadow-lg hover:shadow-green-500/25">
              Start a Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
