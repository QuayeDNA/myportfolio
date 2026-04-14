import React from "react";

interface StructuredDataProps {
  type: "website" | "person" | "article" | "project";
  data: Record<string, any>;
}

export const StructuredData: React.FC<StructuredDataProps> = ({
  type,
  data,
}) => {
  const getStructuredData = () => {
    const baseData = {
      "@context": "https://schema.org",
      "@type":
        type === "website"
          ? "WebSite"
          : type === "person"
          ? "Person"
          : type === "article"
          ? "Article"
          : "CreativeWork",
    };

    switch (type) {
      case "website":
        return {
          ...baseData,
          name: data.name || "David Quaye - Portfolio",
          description:
            data.description ||
            "Full-stack developer and creative designer portfolio",
          url: data.url || "https://quayedna-portfolio.vercel.app",
          author: {
            "@type": "Person",
            name: "David Quaye",
            jobTitle: "Full-Stack Developer & Designer",
            url: "https://quayedna-portfolio.vercel.app",
          },
          publisher: {
            "@type": "Person",
            name: "David Quaye",
          },
        };

      case "person":
        return {
          ...baseData,
          name: data.name || "David Quaye",
          jobTitle: data.jobTitle || "Full-Stack Developer & Designer",
          description:
            data.description ||
            "Passionate software developer and designer specializing in frontend development, UI/UX design, and game development.",
          url: data.url || "https://quayedna-portfolio.vercel.app",
          sameAs: data.socialLinks || [
            "https://github.com/QuayeDNA",
            "https://linkedin.com/in/quayedna",
          ],
          knowsAbout: data.skills || [
            "React",
            "TypeScript",
            "Node.js",
            "UI/UX Design",
            "Game Development",
          ],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Takoradi",
            addressRegion: "Ghana",
            addressCountry: "GH",
          },
        };

      case "article":
        return {
          ...baseData,
          headline: data.title,
          description: data.description || data.excerpt,
          author: {
            "@type": "Person",
            name: "David Quaye",
            url: "https://quayedna-portfolio.vercel.app",
          },
          publisher: {
            "@type": "Person",
            name: "David Quaye",
          },
          datePublished: data.date,
          dateModified: data.dateModified || data.date,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id":
              data.url ||
              `https://quayedna-portfolio.vercel.app/blog/${data.id}`,
          },
          keywords: Array.isArray(data.tags) ? data.tags.join(", ") : "",
          articleSection: "Technology",
        };

      case "project":
        return {
          ...baseData,
          name: data.title,
          description: data.description,
          url:
            data.liveUrl ||
            data.githubUrl ||
            `https://quayedna-portfolio.vercel.app/projects/${data.id}`,
          image:
            data.images?.[0] ||
            "https://quayedna-portfolio.vercel.app/assets/profile.png",
          author: {
            "@type": "Person",
            name: data.author?.name || "David Quaye",
            url: data.author?.url || "https://quayedna-portfolio.vercel.app",
          },
          dateCreated: data.dateCreated,
          programmingLanguage: Array.isArray(data.technologies)
            ? data.technologies
            : [],
          keywords: Array.isArray(data.technologies)
            ? data.technologies.join(", ")
            : "",
        };

      default:
        return baseData;
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getStructuredData(), null, 2),
      }}
    />
  );
};
