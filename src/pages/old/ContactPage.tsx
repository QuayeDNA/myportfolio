import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  MessageCircle,
  User,
  CheckCircle,
} from "lucide-react";
import { useSiteDataContext } from "../../contexts/old/SiteDataContext";
import { useContactForm } from "../../hooks/old/useContactForm";
import { StructuredData } from "../../components/old/StructuredData";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactPage: React.FC = () => {
  const { contactInfo } = useSiteDataContext();
  const { submitToSupabase, isEnabled: supabaseEnabled } = useContactForm();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    // Try Supabase first if configured
    if (supabaseEnabled) {
      const saved = await submitToSupabase(data);
      if (saved) {
        setIsSubmitted(true);
        reset();
        setTimeout(() => setIsSubmitted(false), 5000);
        return;
      }
    }

    // Fallback: mailto link
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
    );
    const mailtoLink = `mailto:quayedavid245@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;

    await new Promise((resolve) => setTimeout(resolve, 500));

    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };
  return (
    <div className="p-4 md:p-6 lg:p-8 text-white pb-20 lg:pb-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 lg:mb-4 text-green-400">
            CONTACT
          </h1>
          <div className="w-12 md:w-14 lg:w-16 h-1 bg-green-500 mb-4 lg:mb-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Contact Information */}
          <div>
            <h2 className="text-xl lg:text-2xl font-semibold mb-4 lg:mb-6 text-green-300">
              Get In Touch
            </h2>
            <p className="text-gray-300 mb-6 lg:mb-8 text-sm lg:text-base">
              Ready to bring your ideas to life? I'm available for freelance
              projects, collaborations, and new opportunities. Let's discuss how
              I can help you achieve your goals with my diverse skill set in
              development, design, and beyond.
            </p>

            <div className="space-y-4 lg:space-y-6">
              <div className="flex items-center space-x-3 lg:space-x-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm lg:text-base">
                    Email
                  </h3>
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
                  <h3 className="text-white font-semibold text-sm lg:text-base">
                    Phone
                  </h3>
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
                  <h3 className="text-white font-semibold text-sm lg:text-base">
                    Location
                  </h3>
                  <p className="text-gray-300 text-sm lg:text-base">
                    Takoradi, Ghana
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 lg:space-x-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Github className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm lg:text-base">
                    GitHub
                  </h3>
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
                  <h3 className="text-white font-semibold text-sm lg:text-base">
                    LinkedIn
                  </h3>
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
                  <h4 className="text-green-300 font-semibold text-sm mb-1">
                    Quick Response
                  </h4>
                  <p className="text-gray-400 text-xs lg:text-sm">
                    I typically respond to messages within 24 hours. For urgent
                    matters, feel free to call or reach out via WhatsApp.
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

            {isSubmitted && (
              <div className="mb-6 bg-green-600/20 border border-green-500/50 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div>
                  <h4 className="text-green-300 font-semibold">
                    Message Sent!
                  </h4>
                  <p className="text-gray-300 text-sm">
                    Thank you for your message. I'll get back to you within 24
                    hours.
                  </p>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4 lg:space-y-6"
            >
              <div>
                <label className="block text-gray-300 mb-2 text-sm lg:text-base font-medium">
                  Name *
                </label>
                <input
                  {...register("name", { required: "Name is required" })}
                  type="text"
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm lg:text-base ${
                    errors.name ? "border-red-500" : "border-gray-700"
                  }`}
                  placeholder="Your Full Name"
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm lg:text-base font-medium">
                  Email *
                </label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="email"
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm lg:text-base ${
                    errors.email ? "border-red-500" : "border-gray-700"
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm lg:text-base font-medium">
                  Subject *
                </label>
                <input
                  {...register("subject", { required: "Subject is required" })}
                  type="text"
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm lg:text-base ${
                    errors.subject ? "border-red-500" : "border-gray-700"
                  }`}
                  placeholder="Project Inquiry / Collaboration / etc."
                />
                {errors.subject && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-300 mb-2 text-sm lg:text-base font-medium">
                  Message *
                </label>
                <textarea
                  {...register("message", {
                    required: "Message is required",
                    minLength: {
                      value: 10,
                      message: "Message must be at least 10 characters",
                    },
                  })}
                  rows={6}
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-white focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 transition-all text-sm lg:text-base resize-none ${
                    errors.message ? "border-red-500" : "border-gray-700"
                  }`}
                  placeholder="Tell me about your project, ideas, or how I can help you..."
                />
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 lg:py-4 px-6 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-green-500/20 text-sm lg:text-base touch-manipulation"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 lg:w-5 lg:h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <p className="text-gray-400 text-xs lg:text-sm text-center">
                * Required fields. I'll get back to you within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Structured Data for SEO */}
      <StructuredData
        type="website"
        data={{
          name: "David Quaye - Contact",
          description:
            "Get in touch with David Quaye. Contact information, social media links, and contact form for collaborations and opportunities.",
          url: "https://quayedna-portfolio.vercel.app/contact",
          author: {
            name: "David Quaye",
            url: "https://quayedna-portfolio.vercel.app",
          },
          publisher: {
            name: "David Quaye",
            url: "https://quayedna-portfolio.vercel.app",
          },
        }}
      />
    </div>
  );
};
