import { useEffect } from "react";

const SITE_NAME = "WikTech Solution";
/* Live Railway domain. Update index.html, robots.txt and sitemap.xml to match
   if a custom domain is added. */
const ORIGIN = "https://wiktech-solution-production.up.railway.app";

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (!el) {
    el = selector.startsWith("link")
      ? document.createElement("link")
      : document.createElement("meta");
    if (selector.startsWith("link")) {
      (el as HTMLLinkElement).rel = "canonical";
    } else {
      const name = selector.match(/\[(?:name|property)="([^"]+)"\]/)?.[1] ?? "";
      const isOg = name.startsWith("og:") || name.startsWith("twitter:");
      el.setAttribute(isOg ? "property" : "name", name);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/**
 * Per-page title, description and canonical URL.
 *
 * This is a single-page app, so without it every route shares the one static
 * title in index.html — which is what search engines and link previews see.
 * Rendered inside a route, it updates the tags on mount and whenever the props
 * change; tags are left in place between routes because the next page
 * overwrites them.
 *
 * `structuredData` accepts one JSON-LD object per page (Service, FAQPage,
 * Article, BreadcrumbList); it is removed on unmount so pages never inherit
 * another page's schema.
 */
export default function Seo({
  title,
  description,
  path,
  image = "/og-image.jpg",
  structuredData,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE_NAME}`;
    const url = `${ORIGIN}${path}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:image"]', "content", `${ORIGIN}${image}`);
    setMeta('meta[name="twitter:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [title, description, path, image]);

  useEffect(() => {
    if (!structuredData) return;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.seo = "route";
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
    return () => script.remove();
  }, [structuredData]);

  return null;
}
