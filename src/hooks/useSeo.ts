import { useEffect } from "react";

interface SeoOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
}

const BASE_URL = "https://www.handcraftedwoodelegance.com";

const setMetaTag = (selector: string, attribute: "name" | "property", key: string, content: string) => {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

export const useSeo = ({ title, description, canonicalPath = "/", keywords }: SeoOptions) => {
  useEffect(() => {
    const cleanPath = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${BASE_URL}${cleanPath}`;

    document.title = title;

    setMetaTag('meta[name="title"]', "name", "title", title);
    setMetaTag('meta[name="description"]', "name", "description", description);
    if (keywords) {
      setMetaTag('meta[name="keywords"]', "name", "keywords", keywords);
    }

    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);

    setMetaTag('meta[property="twitter:title"]', "property", "twitter:title", title);
    setMetaTag('meta[property="twitter:description"]', "property", "twitter:description", description);
    setMetaTag('meta[property="twitter:url"]', "property", "twitter:url", canonicalUrl);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);
  }, [title, description, canonicalPath, keywords]);
};
