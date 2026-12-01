import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { seoFor } from "../seo";

// Updates, adds or removes (`attrs` null) a tag in <head>.
function setTag(selector: string, tag: "meta" | "link", attrs: Record<string, string> | null) {
  let el = document.head.querySelector(selector);
  if (!attrs) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(tag);
    document.head.append(el);
  }
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
}

// Keeps title, description, canonical and robots right when the visitor moves
// between pages. The first page load gets them from build/seoPlugin.ts.
export const Seo: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, canonical } = seoFor(pathname);
    document.title = title;
    setTag(
      'meta[name="description"]',
      "meta",
      description ? { name: "description", content: description } : null
    );
    setTag(
      'link[rel="canonical"]',
      "link",
      canonical ? { rel: "canonical", href: canonical } : null
    );
    setTag(
      'meta[name="robots"]',
      "meta",
      canonical ? null : { name: "robots", content: "noindex, nofollow" }
    );
  }, [pathname]);

  return null;
};
