import { ROUTES } from "./routes";

// The address of the live site, without a trailing slash. Change it here when
// Nelly's own domain is in use: canonical links, sitemap.xml, robots.txt and
// link previews all follow.
export const SITE_URL = "https://hast-skogens-hovar.vercel.app";

export type Seo = {
  title: string;
  description?: string;
  canonical?: string; // missing = the page must not be indexed
};

// SEO data for an address. Login, admin and unknown addresses are not indexed.
export function seoFor(pathname: string): Seo {
  const path = pathname.replace(/\/+$/, "") || "/";
  const route = ROUTES.find((r) => r.path === path);
  if (route && "description" in route) {
    return {
      title: route.title,
      description: route.description,
      canonical: SITE_URL + route.path,
    };
  }
  if (route) return { title: route.title };
  if (path.startsWith("/admin/")) return { title: "Admin | Hästskogens Hovar" };
  return { title: "Sidan finns inte | Hästskogens Hovar" };
}
