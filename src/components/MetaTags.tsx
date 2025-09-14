import React, { useEffect } from "react";

interface MetaTagsProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: "website" | "article" | "profile";
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
}

export const MetaTags: React.FC<MetaTagsProps> = ({
  title = "David Quaye - Full Stack Developer & Game Developer",
  description = "Portfolio of David Quaye, a passionate full-stack developer and game developer specializing in React, Node.js, and modern web technologies.",
  keywords = "David Quaye, full stack developer, game developer, React, Node.js, TypeScript, portfolio",
  image = "https://quayedna-portfolio.vercel.app/assets/profile.png",
  url = "https://quayedna-portfolio.vercel.app",
  type = "website",
  author,
  publishedTime,
  modifiedTime,
  section,
  tags,
}) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, property = false) => {
      const attribute = property ? "property" : "name";
      let element = document.querySelector(
        `meta[${attribute}="${name}"]`
      ) as HTMLMetaElement;

      if (element) {
        element.content = content;
      } else {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        element.content = content;
        document.head.appendChild(element);
      }
    };

    // Basic meta tags
    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);
    updateMetaTag("author", author || "David Quaye");

    // Open Graph tags
    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:image", image, true);
    updateMetaTag("og:url", url, true);
    updateMetaTag("og:type", type, true);
    updateMetaTag("og:site_name", "David Quaye Portfolio", true);

    // Twitter Card tags
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", image);
    updateMetaTag("twitter:url", url);

    // Article specific tags
    if (type === "article") {
      if (author) updateMetaTag("article:author", author, true);
      if (publishedTime)
        updateMetaTag("article:published_time", publishedTime, true);
      if (modifiedTime)
        updateMetaTag("article:modified_time", modifiedTime, true);
      if (section) updateMetaTag("article:section", section, true);
      if (tags) {
        tags.forEach((tag) => {
          updateMetaTag("article:tag", tag, true);
        });
      }
    }

    // Profile specific tags
    if (type === "profile") {
      updateMetaTag("profile:first_name", "David", true);
      updateMetaTag("profile:last_name", "Quaye", true);
      updateMetaTag("profile:username", "davidquaye", true);
    }

    // Additional SEO tags
    updateMetaTag("robots", "index, follow");
    updateMetaTag("googlebot", "index, follow");
    updateMetaTag("viewport", "width=device-width, initial-scale=1.0");
  }, [
    title,
    description,
    keywords,
    image,
    url,
    type,
    author,
    publishedTime,
    modifiedTime,
    section,
    tags,
  ]);

  return null; // This component doesn't render anything
};
