import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseUrl = "https://quayedna-portfolio.vercel.app";
const pages = [
  { url: "/", priority: "1.0", changefreq: "weekly" },
  { url: "/profile", priority: "0.9", changefreq: "monthly" },
  { url: "/projects", priority: "0.9", changefreq: "weekly" },
  { url: "/blog", priority: "0.8", changefreq: "weekly" },
  { url: "/contact", priority: "0.7", changefreq: "monthly" },
  { url: "/education", priority: "0.6", changefreq: "monthly" },
  { url: "/experience", priority: "0.6", changefreq: "monthly" },
  { url: "/resume", priority: "0.7", changefreq: "monthly" },
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">

${pages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <priority>${page.priority}</priority>
    <changefreq>${page.changefreq}</changefreq>
  </url>`
  )
  .join("\n")}

</urlset>`;

const publicDir = path.join(__dirname, "public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml);
console.log("Sitemap generated successfully at public/sitemap.xml");
