import { useEffect } from "react";
import { siteMeta } from "../data/portfolioData";

interface PageMeta {
  title: string;
  description?: string;
  ogImage?: string;
}

function setMeta(name: string, property: string, content: string) {
  const attr = name.startsWith("og:") || name.startsWith("twitter:") ? "property" : "name";
  const selector = `meta[${attr}="${property}"]`;
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    const fullTitle = `${meta.title} — ${siteMeta.title}`;
    document.title = fullTitle;

    setMeta("description", "description", meta.description ?? siteMeta.description);
    setMeta("og:title", "og:title", fullTitle);
    setMeta("og:description", "og:description", meta.description ?? siteMeta.description);
    setMeta("og:image", "og:image", meta.ogImage ?? siteMeta.ogImage);
    setMeta("twitter:title", "twitter:title", fullTitle);
    setMeta("twitter:description", "twitter:description", meta.description ?? siteMeta.description);
    setMeta("twitter:image", "twitter:image", meta.ogImage ?? siteMeta.ogImage);

    return () => {
      document.title = siteMeta.title;
    };
  }, [meta]);
}
