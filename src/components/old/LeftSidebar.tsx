import React from "react";
import { Phone, Mail, Github, Linkedin, X } from "lucide-react";
import { SkillCarousel } from "./SkillCarousel";
import { useSiteDataContext } from "../../contexts/old/SiteDataContext";

interface LeftSidebarProps {
  onClose?: () => void;
}

export const LeftSidebar: React.FC<LeftSidebarProps> = ({ onClose }) => {
  const { skills: skillsByCategory, contactInfo } = useSiteDataContext();
  return (
    <aside
      className="w-full h-full bg-gradient-to-b from-green-800 to-green-900 text-white overflow-y-auto"
      role="complementary"
      aria-label="Profile sidebar with contact information and skills"
    >
      <div className="p-4 md:p-6 lg:p-8">
        {/* Mobile Close Button */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 text-white hover:text-green-300 transition-colors focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-green-800 rounded"
            aria-label="Close sidebar"
            type="button"
          >
            <X size={24} aria-hidden="true" />
          </button>
        )}

        {/* Profile Section */}
        <section
          className="text-center mb-6 lg:mb-8"
          aria-labelledby="profile-heading"
        >
          {/* Profile Photo */}
          <div className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto mb-4 lg:mb-6 rounded-full overflow-hidden border-4 border-green-600 shadow-lg">
            <img
              src="/assets/profile.png"
              alt="Profile photo of David Quaye"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Name and Title */}
          <h1
            id="profile-heading"
            className="text-lg md:text-xl lg:text-2xl font-bold mb-2"
          >
            QUAYE DAVID NII AYITEY
          </h1>
          <p className="text-green-200 text-xs md:text-sm mb-4 lg:mb-6 leading-relaxed">
            Graphic Designer, UI/UX Designer, Frontend Developer & Game
            Developer
          </p>

          {/* Contact Info */}
          <address className="space-y-2 lg:space-y-3 text-xs md:text-sm not-italic">
            <div className="flex items-center justify-center space-x-2">
              <Phone
                size={14}
                className="text-green-300 flex-shrink-0"
                aria-hidden="true"
              />
              <a
                href={`tel:${contactInfo.phone}`}
                className="hover:text-green-300 transition-colors focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-green-800 rounded px-1"
                aria-label={`Call ${contactInfo.phone}`}
              >
                {contactInfo.phone}
              </a>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Mail
                size={14}
                className="text-green-300 flex-shrink-0"
                aria-hidden="true"
              />
              <a
                href={`mailto:${contactInfo.email}`}
                className="break-all text-xs hover:text-green-300 transition-colors focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-green-800 rounded px-1"
                aria-label={`Email ${contactInfo.email}`}
              >
                {contactInfo.email}
              </a>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Github
                size={14}
                className="text-green-300 flex-shrink-0"
                aria-hidden="true"
              />
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all hover:text-green-300 transition-colors focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-green-800 rounded px-1"
                aria-label="Visit GitHub profile (opens in new tab)"
              >
                {contactInfo.github.replace("https://", "")}
              </a>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Linkedin
                size={14}
                className="text-green-300 flex-shrink-0"
                aria-hidden="true"
              />
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all hover:text-green-300 transition-colors focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 focus:ring-offset-green-800 rounded px-1"
                aria-label="Visit LinkedIn profile (opens in new tab)"
              >
                {contactInfo.linkedin.replace("https://", "")}
              </a>
            </div>
          </address>
        </section>

        {/* Skills Section with Carousel */}
        <section className="mb-6 lg:mb-8" aria-labelledby="skills-heading">
          <h2
            id="skills-heading"
            className="text-lg md:text-xl font-bold mb-4 lg:mb-6 text-center"
          >
            Skills
          </h2>

          <SkillCarousel skillCategories={skillsByCategory} className="mb-6" />
        </section>

        {/* References Section */}
        <section className="mb-8" aria-labelledby="references-heading">
          <h2
            id="references-heading"
            className="text-xl font-bold mb-4 text-center"
          >
            References
          </h2>
          <p className="text-center text-green-200 text-sm">
            Available on Request
          </p>
        </section>

        {/* Hobbies Section */}
        <section className="mb-8" aria-labelledby="hobbies-heading">
          <h2
            id="hobbies-heading"
            className="text-xl font-bold mb-4 text-center"
          >
            Hobbies
          </h2>
          <ul
            className="flex flex-wrap justify-center gap-2"
            role="list"
            aria-label="List of hobbies"
          >
            <li>
              <span
                className="bg-green-700 px-3 py-1 rounded-full text-xs"
                role="listitem"
              >
                Gaming
              </span>
            </li>
            <li>
              <span
                className="bg-green-700 px-3 py-1 rounded-full text-xs"
                role="listitem"
              >
                Music
              </span>
            </li>
            <li>
              <span
                className="bg-green-700 px-3 py-1 rounded-full text-xs"
                role="listitem"
              >
                Designing
              </span>
            </li>
            <li>
              <span
                className="bg-green-700 px-3 py-1 rounded-full text-xs"
                role="listitem"
              >
                Pixel Art
              </span>
            </li>
            <li>
              <span
                className="bg-green-700 px-3 py-1 rounded-full text-xs"
                role="listitem"
              >
                Game Dev
              </span>
            </li>
          </ul>
        </section>
      </div>
    </aside>
  );
};
