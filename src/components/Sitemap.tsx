export const Sitemap = () => {
  const baseUrl =
    import.meta.env.VITE_SITE_URL || "https://quayedna-portfolio.vercel.app";
  const pages = [
    { url: "/", changefreq: "weekly", priority: "1.0" },
    { url: "/education", changefreq: "monthly", priority: "0.8" },
    { url: "/experience", changefreq: "monthly", priority: "0.8" },
    { url: "/projects", changefreq: "weekly", priority: "0.9" },
    { url: "/contact", changefreq: "monthly", priority: "0.7" },
  ];

  const generateSitemap = () => {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>`;

    return sitemap;
  };

  const downloadSitemap = () => {
    const sitemap = generateSitemap();
    const blob = new Blob([sitemap], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sitemap.xml";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 bg-gray-800 rounded-lg">
      <h3 className="text-lg font-semibold text-green-300 mb-4">
        SEO Sitemap Generator
      </h3>
      <p className="text-gray-300 mb-4">
        Generate and download a sitemap.xml file for search engines.
      </p>
      <button
        onClick={downloadSitemap}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
      >
        Download Sitemap
      </button>
      <div className="mt-4 text-xs text-gray-400">
        <p>Includes: Profile, Education, Experience, Projects, Contact pages</p>
      </div>
    </div>
  );
};

export default Sitemap;
