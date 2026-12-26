import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import site from "../data/site.json";

const DEFAULT_TITLE =
  "Hamilton Pentecostal Church (HPC NZ) — Malayalam Pentecostal Church in Hamilton";
const DEFAULT_DESCRIPTION = site.description;

// Updates the browser tab title, meta description, Open Graph tags, and canonical link for each page
export function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const matched = site.routes.find((r) => r.path === pathname);
    const title = matched
      ? matched.path === "/"
        ? DEFAULT_TITLE
        : `${matched.title} — ${site.siteName} (${site.shortName})`
      : `Page Not Found — ${site.siteName} (${site.shortName})`;
    const description = matched?.description ?? DEFAULT_DESCRIPTION;
    const domain = site.domain.replace(/\/$/, "");
    const canonicalUrl = `${domain}${pathname}`;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", canonicalUrl);
    }

    // Tell search engines not to index unknown 404 pages
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!matched && pathname !== "/") {
      if (!robotsMeta) {
        robotsMeta = document.createElement("meta");
        robotsMeta.setAttribute("name", "robots");
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute("content", "noindex");
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
  }, [pathname]);
}
