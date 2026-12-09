// frontend/src/components/SEO.tsx
import { useEffect } from "react";

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  image?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  image,
  noIndex = false,
  structuredData,
}) => {
  useEffect(() => {
    const cleanTitle = title.replace(/\s*\|\s*3D\s*Unity/gi, "").trim();
    const formattedTitle = cleanTitle ? `3D Unity | ${cleanTitle}` : "3D Unity | Premium 3D Printing Studio";
    document.title = formattedTitle;

    const favicons = document.querySelectorAll("link[rel~='icon']");
    favicons.forEach((el) => {
      (el as HTMLLinkElement).href = "/favicon.png";
    });

    const setMetaTag = (attribute: string, attrName: string, content: string) => {
      let meta = document.querySelector(`meta[${attribute}="${attrName}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, attrName);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    const pageUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector("link[rel='canonical']") as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", pageUrl);

    setMetaTag("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");
    setMetaTag("property", "og:url", pageUrl);
    setMetaTag("property", "twitter:url", pageUrl);

    if (description) {
      setMetaTag("name", "description", description);
      setMetaTag("property", "og:description", description);
      setMetaTag("property", "twitter:description", description);
    }

    if (keywords) {
      setMetaTag("name", "keywords", keywords);
    }

    setMetaTag("property", "og:title", formattedTitle);
    setMetaTag("property", "twitter:title", formattedTitle);

    if (image) {
      const absoluteImage = /^https?:\/\//i.test(image)
        ? image
        : `${window.location.origin}${image.startsWith("/") ? image : `/${image}`}`;
      setMetaTag("property", "og:image", absoluteImage);
      setMetaTag("property", "twitter:image", absoluteImage);
    }

    const scriptId = "dynamic-seo-jsonld";
    const existingScript = document.getElementById(scriptId);
    if (structuredData) {
      const script = existingScript || document.createElement("script");
      script.id = scriptId;
      script.setAttribute("type", "application/ld+json");
      script.textContent = JSON.stringify(structuredData);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [title, description, keywords, image, noIndex, structuredData]);

  return null;
};

export default SEO;
