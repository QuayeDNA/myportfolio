import React from "react";
import {
  Phone,
  Mail,
  Github,
  MapPin,
  Award,
  Briefcase,
  Code,
  Cloud,
  Users,
} from "lucide-react";

const ResumePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-black print:m-0 print:p-0">
      {/* A4 Page Container */}
      <div className="max-w-[210mm] min-h-[297mm] mx-auto bg-white shadow-lg print:shadow-none print:max-w-none print:min-h-none">
        {/* Resume Header */}
        <div className="bg-gradient-to-r from-green-800 to-green-900 text-white p-8 print:p-6">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
            {/* Profile Image */}
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-green-400 shadow-lg flex-shrink-0">
              <img
                src="/assets/profile.png"
                alt="Quaye David Nii Ayitey"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Header Info */}
            <div className="text-center md:text-left flex-1">
              <h1 className="text-2xl md:text-4xl font-bold mb-2">
                QUAYE DAVID NII AYITEY
              </h1>
              <p className="text-green-200 text-sm md:text-lg mb-4">
                Front-End-Heavy Full-Stack Developer & Designer
              </p>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin size={16} className="text-green-300" />
                  <span>Greater Accra, Accra, Ghana</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={16} className="text-green-300" />
                  <span>+233 59 207 8372</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={16} className="text-green-300" />
                  <span>quayedavid245@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Github size={16} className="text-green-300" />
                  <span>quayedna</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resume Content */}
        <div className="p-8 print:p-6">
          {/* Professional Summary */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-green-800 border-b-2 border-green-800 pb-2 mb-4">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Highly motivated Front-End-Heavy Full-Stack Developer & Designer
              with hands-on experience using modern frameworks/libraries
              (React.js, Angular, React Native, Electron, Vite) and UI tools
              (TailwindCSS, Shadcn UI). Well versed also in backend development
              (Node.js, Express, MySQL, MongoDB, Java) and content management
              systems (WordPress, StoryBlok, Contentful, Sanity). Certified AWS
              Cloud Practitioner, with strong problem-solving, collaboration,
              and teaching experience. Pursuing greater challenges in web and
              app development, especially where front-end design/UX is central.
            </p>
          </section>

          {/* Skills */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-green-800 border-b-2 border-green-800 pb-2 mb-4">
              SKILLS
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Front-End / UI */}
              <div>
                <h3 className="font-semibold text-green-700 mb-2 flex items-center">
                  <Code size={18} className="mr-2" />
                  Front-End / UI / Libraries / Frameworks
                </h3>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• React.js, Angular, React Native, Electron</li>
                  <li>• Vite, TailwindCSS, Shadcn UI</li>
                  <li>
                    • Prototyping, responsive design, cross-device compatibility
                  </li>
                </ul>
              </div>

              {/* Back-End / Databases */}
              <div>
                <h3 className="font-semibold text-green-700 mb-2 flex items-center">
                  <Briefcase size={18} className="mr-2" />
                  Back-End / Databases
                </h3>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• Node.js, Express</li>
                  <li>• MySQL, MongoDB</li>
                  <li>• Java (for backend work)</li>
                </ul>
              </div>

              {/* CMS / Content Tools */}
              <div>
                <h3 className="font-semibold text-green-700 mb-2 flex items-center">
                  <Cloud size={18} className="mr-2" />
                  CMS / Headless / Content Tools
                </h3>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• WordPress, StoryBlok, Contentful, Sanity</li>
                </ul>
              </div>

              {/* Cloud & Other Tools */}
              <div>
                <h3 className="font-semibold text-green-700 mb-2 flex items-center">
                  <Award size={18} className="mr-2" />
                  Cloud & Other Tools
                </h3>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>
                    • AWS services; AWS Certification – Cloud Practitioner
                  </li>
                  <li>
                    • Version control (Git), project tools (Jira, Confluence)
                  </li>
                  <li>
                    • Development workflow, deployment, debugging, performance
                    optimization
                  </li>
                </ul>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="mt-6">
              <h3 className="font-semibold text-green-700 mb-2 flex items-center">
                <Users size={18} className="mr-2" />
                Soft Skills
              </h3>
              <ul className="text-gray-700 space-y-1 text-sm">
                <li>• Teaching / mentoring (TA experience)</li>
                <li>• Clear communication, teamwork</li>
                <li>• Attention to detail & user experience</li>
                <li>• Adaptability & ongoing learning</li>
              </ul>
            </div>
          </section>

          {/* Experience */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-green-800 border-b-2 border-green-800 pb-2 mb-4">
              EXPERIENCE
            </h2>

            <div className="space-y-6">
              {/* Teaching Assistant */}
              <div className="border-l-4 border-green-600 pl-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">
                    Teaching Assistant, Software Engineering
                  </h3>
                  <span className="text-green-600 font-medium">2022-2023</span>
                </div>
                <p className="text-green-700 font-medium mb-2">
                  IPMC, Accra, Ghana
                </p>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• Assisted in teaching software engineering courses</li>
                  <li>
                    • Provided support to students, graded work/assignments,
                    helped clarify concepts with both design & backend aspects
                  </li>
                </ul>
              </div>

              {/* React Native Developer */}
              <div className="border-l-4 border-green-600 pl-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">
                    React Native Developer (Freelancer)
                  </h3>
                  <span className="text-green-600 font-medium">2023-2024</span>
                </div>
                <p className="text-green-700 font-medium mb-2">
                  IT Department, Takoradi Technical University
                </p>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>• Developed "Campus Guide App" using React Native</li>
                  <li>
                    • Implemented UI features, connected app front-end to
                    backend data/APIs; ensured usability and performance
                  </li>
                </ul>
              </div>

              {/* Frontend Developer */}
              <div className="border-l-4 border-green-600 pl-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">
                    Frontend Developer
                  </h3>
                  <span className="text-green-600 font-medium">Present</span>
                </div>
                <p className="text-green-700 font-medium mb-2">Amalitech</p>
                <ul className="text-gray-700 space-y-1 text-sm">
                  <li>
                    • Worked largely on front-end using Angular, React, and
                    various CMS tools
                  </li>
                  <li>• Collaborated using Jira and Confluence</li>
                  <li>
                    • Focused on designing and implementing clean, responsive
                    user interfaces and integrating content via CMS
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-green-800 border-b-2 border-green-800 pb-2 mb-4">
              EDUCATION
            </h2>

            <div className="space-y-4">
              <div className="border-l-4 border-green-600 pl-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">
                    Higher National Diploma in Information Technology
                  </h3>
                  <span className="text-green-600 font-medium">2021-2024</span>
                </div>
                <p className="text-green-700 font-medium mb-1">
                  Takoradi Technical University (TTU)
                </p>
                <p className="text-gray-600 text-sm">Second Class Upper</p>
              </div>

              <div className="border-l-4 border-green-600 pl-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">
                    Bachelor's Degree in Information Technology
                  </h3>
                  <span className="text-green-600 font-medium">2024-2025</span>
                </div>
                <p className="text-green-700 font-medium mb-1">
                  Takoradi Technical University (TTU)
                </p>
                <p className="text-gray-600 text-sm">In Progress</p>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-8">
            <h2 className="text-xl font-bold text-green-800 border-b-2 border-green-800 pb-2 mb-4">
              CERTIFICATIONS
            </h2>

            <div className="space-y-4">
              <div className="border-l-4 border-green-600 pl-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">
                    AWS Certified Cloud Practitioner
                  </h3>
                  <span className="text-green-600 font-medium">2025</span>
                </div>
                <p className="text-green-700 font-medium mb-1">
                  Amazon Web Services
                </p>
                <p className="text-gray-600 text-sm">
                  Public badge: Credly – AWS Certified Cloud Practitioner
                </p>
              </div>

              <div className="border-l-4 border-green-600 pl-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">
                    Python Essentials
                  </h3>
                  <span className="text-green-600 font-medium">Completed</span>
                </div>
                <p className="text-green-700 font-medium">
                  Cisco Networking Academy
                </p>
              </div>
            </div>
          </section>

          {/* Additional Information */}
          <section>
            <h2 className="text-xl font-bold text-green-800 border-b-2 border-green-800 pb-2 mb-4">
              ADDITIONAL INFORMATION
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-green-700 mb-2">Languages</h3>
                <p className="text-gray-700 text-sm">English (fluent)</p>
              </div>

              <div>
                <h3 className="font-semibold text-green-700 mb-2">Interests</h3>
                <p className="text-gray-700 text-sm">
                  UI/UX design, front-end performance optimization, exploring
                  new frameworks and libraries
                </p>
              </div>

              <div className="md:col-span-2">
                <h3 className="font-semibold text-green-700 mb-2">Tools</h3>
                <p className="text-gray-700 text-sm">
                  Git, Jira, Confluence, etc.
                </p>
                <p className="text-gray-600 text-sm mt-2 italic">
                  References available upon request
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Print Styles */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @media print {
            .print\\:m-0 { margin: 0 !important; }
            .print\\:p-0 { padding: 0 !important; }
            .print\\:shadow-none { box-shadow: none !important; }
            .print\\:max-w-none { max-width: none !important; }
            .print\\:min-h-none { min-height: none !important; }
            .print\\:p-6 { padding: 1.5rem !important; }
          }
        `,
        }}
      />
    </div>
  );
};

export { ResumePage };
