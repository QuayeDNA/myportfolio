import React from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle, User } from 'lucide-react';
import { contactInfo } from '../constants/data';

export const ContactPage: React.FC = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">CONTACT</h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Contact Information */}
          <div>
            <h2 className="text-xl lg:text-2xl font-semibold mb-4 lg:mb-6 text-green-300">Get In Touch</h2>
            <p className="text-gray-300 mb-6 lg:mb-8 text-sm lg:text-base">
              Ready to bring your ideas to life? I'm available for freelance projects, collaborations, 
              and new opportunities. Let's discuss how I can help you achieve your goals with my diverse 
              skill set in development, design, and beyond.
            </p>

            <div className="space-y-4 lg:space-y-6">
              <div className="flex items-center space-x-3 lg:space-x-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm lg:text-base">Email</h3>
                  <a 
                    href={`mailto:${contactInfo.email}`}
                    className="text-gray-300 hover:text-green-400 transition-colors text-sm lg:text-base break-all"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3 lg:space-x-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm lg:text-base">Phone</h3>
                  <a 
                    href={`tel:${contactInfo.phone}`}
                    className="text-gray-300 hover:text-green-400 transition-colors text-sm lg:text-base"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3 lg:space-x-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm lg:text-base">Location</h3>
                  <p className="text-gray-300 text-sm lg:text-base">Takoradi, Ghana</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 lg:space-x-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Github className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm lg:text-base">GitHub</h3>
                  <a 
                    href={`https://github.com/QuayeDNA`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-green-400 transition-colors text-sm lg:text-base"
                  >
                    {contactInfo.github}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3 lg:space-x-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Linkedin className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm lg:text-base">LinkedIn</h3>
                  <a 
                    href={`https://linkedin.com/in/david-quaye-dna`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-green-400 transition-colors text-sm lg:text-base"
                  >
                    {contactInfo.linkedin}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Response Time Notice */}
            <div className="mt-6 lg:mt-8 bg-gray-800/50 rounded-lg p-4 border border-gray-700">
              <div className="flex items-start space-x-3">
                <MessageCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-green-300 font-semibold text-sm mb-1">Quick Response</h4>
                  <p className="text-gray-400 text-xs lg:text-sm">
                    I typically respond to messages within 24 hours. For urgent matters, 
                    feel free to call or reach out via WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-xl lg:text-2xl font-semibold mb-4 lg:mb-6 text-green-300 flex items-center gap-2">
              <User className="w-5 h-5 lg:w-6 lg:h-6" />
              Send Message
            </h2>
            <form className="space-y-4 lg:space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 text-sm lg:text-base font-medium">Name *</label>
                <input
                  type="text"
                  required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm lg:text-base"
                  placeholder="Your Full Name"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm lg:text-base font-medium">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm lg:text-base"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm lg:text-base font-medium">Subject *</label>
                <input
                  type="text"
                  required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm lg:text-base"
                  placeholder="Project Inquiry / Collaboration / etc."
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm lg:text-base font-medium">Message *</label>
                <textarea
                  rows={6}
                  required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm lg:text-base resize-none"
                  placeholder="Tell me about your project, ideas, or how I can help you..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white py-3 lg:py-4 px-6 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-green-500/20 text-sm lg:text-base touch-manipulation"
              >
                <Send className="w-4 h-4 lg:w-5 lg:h-5" />
                <span>Send Message</span>
              </button>

              <p className="text-gray-400 text-xs lg:text-sm text-center">
                * Required fields. I'll get back to you within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
