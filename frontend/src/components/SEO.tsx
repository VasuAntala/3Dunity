// frontend/src/components/SEO.tsx
import { useEffect } from "react";

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  image?: string;
}

export const SEO: React.FC<SEOProps> = ({ title, description, keywords, image }) => {
  useEffect(() => {
    document.title = `${title} | 3D Unity`;

    const setMetaTag = (attribute: string, attrName: string, content: string) => {
      let meta = document.querySelector(`meta[${attribute}="${attrName}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, attrName);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    if (description) {
      setMetaTag("name", "description", description);
      setMetaTag("property", "og:description", description);
      setMetaTag("property", "twitter:description", description);
    }

    if (keywords) {
      setMetaTag("name", "keywords", keywords);
    }

    setMetaTag("property", "og:title", `${title} | 3D Unity`);
    setMetaTag("property", "twitter:title", `${title} | 3D Unity`);

    if (image) {
      setMetaTag("property", "og:image", image);
      setMetaTag("property", "twitter:image", image);
    }
  }, [title, description, keywords, image]);

  return null;
};

export default SEO;

