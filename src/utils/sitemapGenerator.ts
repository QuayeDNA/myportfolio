import { projects } from "../constants/projectData";
import { blogPosts } from "../constants/data";

interface SitemapPage {
  url: string;
  priority: string;
  changefreq: string;
  lastmod?: string;
}

export const generateSitemap = () => {
  const baseUrl = "https://quayedna-portfolio.vercel.app";

  // Static pages
  const staticPages: SitemapPage[] = [
    { url: "/", priority: "1.0", changefreq: "weekly" },
    { url: "/profile", priority: "0.9", changefreq: "monthly" },
    { url: "/projects", priority: "0.9", changefreq: "weekly" },
    { url: "/blog", priority: "0.8", changefreq: "weekly" },
    { url: "/contact", priority: "0.7", changefreq: "monthly" },
    { url: "/education", priority: "0.6", changefreq: "monthly" },
    { url: "/experience", priority: "0.6", changefreq: "monthly" },
    { url: "/resume", priority: "0.7", changefreq: "monthly" },
  ];

  // Dynamic project pages
  const projectPages: SitemapPage[] = projects.map((project) => ({
    url: `/projects/${project.id}`,
    priority: "0.8",
    changefreq: "monthly",
    lastmod: project.year ? `${project.year}-01-01` : undefined,
  }));

  // Dynamic blog post pages
  const blogPages: SitemapPage[] = blogPosts.map((post) => ({
    url: `/blog/${post.id}`,
    priority: "0.7",
    changefreq: "monthly",
    lastmod: post.date,
  }));

  // Combine all pages
  const allPages: SitemapPage[] = [
    ...staticPages,
    ...projectPages,
    ...blogPages,
  ];

  // Generate XML sitemap
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

${allPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <priority>${page.priority}</priority>
    <changefreq>${page.changefreq}</changefreq>${
      page.lastmod
        ? `
    <lastmod>${page.lastmod}</lastmod>`
        : ""
    }
  </url>`
  )
  .join("\n")}

</urlset>`;

  return sitemapXml;
};

export const downloadSitemap = () => {
  const sitemapContent = generateSitemap();
  const blob = new Blob([sitemapContent], { type: "application/xml" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "sitemap.xml";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
