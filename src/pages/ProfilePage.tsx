import React from "react";
import { services } from "../constants/data";
import { ServiceCard } from "../components/ServiceCard";
import { LazyImage } from "../components/LazyImage";
import { StructuredData } from "../components/StructuredData";
import { MetaTags } from "../components/MetaTags";

export const ProfilePage: React.FC = () => {
  return (
    <div>
      <MetaTags
        title="David Quaye - Full Stack Developer & Game Developer"
        description="Portfolio of David Quaye, a passionate full-stack developer and game developer specializing in React, Node.js, and modern web technologies."
        keywords="David Quaye, full stack developer, game developer, React, Node.js, TypeScript, portfolio"
        type="profile"
      />

      <StructuredData
        type="person"
        data={{
          name: "David Quaye",
          jobTitle: "Full-Stack Developer & Designer",
          description:
            "Passionate software developer and designer with expertise in React, TypeScript, UI/UX design, and game development.",
          url: "https://quayedna-portfolio.vercel.app",
          socialLinks: [
            "https://github.com/QuayeDNA",
            "https://linkedin.com/in/david-quaye-dna",
          ],
          skills: [
            "React",
            "TypeScript",
            "Node.js",
            "UI/UX Design",
            "Game Development",
            "Tailwind CSS",
            "Angular",
            "Unity",
            "Godot",
          ],
        }}
      />

      <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-6 lg:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">
              PROFILE
            </h1>
            <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
          </div>

          {/* About Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8 lg:mb-12">
            <div>
              <h2 className="text-xl md:text-2xl font-semibold mb-3 lg:mb-4 text-green-300">
                About Me
              </h2>
              <p className="text-gray-300 leading-relaxed mb-3 lg:mb-4 text-sm lg:text-base">
                Hi! I'm David Quaye, a passionate software developer and
                designer with a love for creating digital experiences that make
                a difference. I specialize in frontend development, UI/UX
                design, and have recently been exploring the exciting world of
                game development.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4 text-sm lg:text-base">
                When I'm not coding, you'll find me experimenting with new
                technologies, playing games for inspiration, or working on
                creative projects that challenge my skills and push me to grow.
              </p>

              {/* CV Download Button */}
              <a
                href="/RESUME.pdf"
                download
                className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Download CV
              </a>
            </div>

            <div>
              <LazyImage
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
                alt="Workspace"
                className="rounded-lg shadow-lg w-full"
                width={600}
                height={400}
                priority={true}
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6 mb-8 lg:mb-12">
            <div className="bg-gray-800 p-3 md:p-4 lg:p-6 rounded-lg text-center">
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-green-400 mb-1 lg:mb-2">
                3+
              </div>
              <div className="text-gray-300 text-xs md:text-sm">
                Years Experience
              </div>
            </div>
            <div className="bg-gray-800 p-3 md:p-4 lg:p-6 rounded-lg text-center">
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-green-400 mb-1 lg:mb-2">
                17+
              </div>
              <div className="text-gray-300 text-xs md:text-sm">
                Projects Completed
              </div>
            </div>
            <div className="bg-gray-800 p-3 md:p-4 lg:p-6 rounded-lg text-center">
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-green-400 mb-1 lg:mb-2">
                15+
              </div>
              <div className="text-gray-300 text-xs md:text-sm">
                Happy Clients
              </div>
            </div>
            <div className="bg-gray-800 p-3 md:p-4 lg:p-6 rounded-lg text-center">
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-green-400 mb-1 lg:mb-2">
                8+
              </div>
              <div className="text-gray-300 text-xs md:text-sm">
                Technologies
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-2xl font-semibold mb-6 text-green-300">
              What I Do
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  id={service.id}
                  title={service.title}
                  description={service.description}
                  color={service.color}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
