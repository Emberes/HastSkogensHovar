import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Plugin } from "vite";
import { ROUTES } from "../src/routes";
import { SITE_URL, seoFor } from "../src/seo";

const PLACEHOLDER = "<!--seo-->";
const IMAGE = `${SITE_URL}/og-image.jpg`;

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Describes the business to search engines. Add telephone, email and areaServed
// when the real contact details and area are decided.
const businessData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Hästskogens Hovar",
  url: `${SITE_URL}/`,
  image: IMAGE,
  sameAs: [
    "https://www.instagram.com/hastskogenshovar",
    "https://www.facebook.com/hastskogenshovar",
  ],
};

function headTags(path: string): string {
  const { title, description, canonical } = seoFor(path);
  const tags = [`<title>${escapeHtml(title)}</title>`];
  const meta = (attr: string, name: string, content: string) =>
    tags.push(`<meta ${attr}="${name}" content="${escapeHtml(content)}" />`);

  if (!description || !canonical) {
    meta("name", "robots", "noindex, nofollow");
    return tags.join("\n    ");
  }
  meta("name", "description", description);
  tags.push(`<link rel="canonical" href="${canonical}" />`);
  meta("property", "og:type", "website");
  meta("property", "og:site_name", "Hästskogens Hovar");
  meta("property", "og:locale", "sv_SE");
  meta("property", "og:title", title);
  meta("property", "og:description", description);
  meta("property", "og:url", canonical);
  meta("property", "og:image", IMAGE);
  meta("property", "og:image:width", "1200");
  meta("property", "og:image:height", "630");
  meta("property", "og:image:alt", "Två hästar mot en blå himmel");
  meta("name", "twitter:card", "summary_large_image");
  if (path === "/") {
    tags.push(`<script type="application/ld+json">${JSON.stringify(businessData)}</script>`);
  }
  return tags.join("\n    ");
}

// Writes one HTML file per route with its own title and meta tags (crawlers for
// link previews do not run JavaScript), plus 404.html, robots.txt and sitemap.xml.
export function seoPlugin(): Plugin {
  return {
    name: "seo",
    transformIndexHtml: {
      order: "pre",
      // In the build the placeholder stays, and is filled in per page below.
      handler: (html, ctx) => (ctx.server ? html.replace(PLACEHOLDER, () => headTags("/")) : html),
    },
    writeBundle(options) {
      const dir = options.dir ?? "dist";
      const template = readFileSync(join(dir, "index.html"), "utf8");
      if (!template.includes(PLACEHOLDER)) this.error(`index.html is missing ${PLACEHOLDER}`);
      const write = (file: string, content: string) => {
        mkdirSync(dirname(join(dir, file)), { recursive: true });
        writeFileSync(join(dir, file), content);
      };
      const page = (path: string) => template.replace(PLACEHOLDER, () => headTags(path));

      for (const { path } of ROUTES) write(join(path, "index.html"), page(path));
      write("404.html", page("/404"));

      // Login and admin are kept out with noindex instead of Disallow: crawlers
      // must be able to read the page to see it, and robots.txt is public.
      write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

      const urls = ROUTES.filter((r) => "description" in r).map(
        (r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`
      );
      write(
        "sitemap.xml",
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
      );
    },
  };
}
