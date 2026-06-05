import { useEffect } from 'react';

/**
 * Custom React Hook to inject page-level metadata dynamically for SEO optimization.
 * Coordinates page titles, keywords, descriptions, and social media Open Graph/Twitter sharing tags.
 */
export const useSEO = ({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  ogType = 'website',
  ogUrl,
}) => {
  useEffect(() => {
    // 1. Dynamic Window Tab Title
    if (title) {
      document.title = title;
    }

    // Helper to select or create metadata tags
    const setMetaTag = (attrName, attrVal, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 2. Search Engine Meta Description
    setMetaTag('name', 'description', description);

    // 3. Search Engine Keywords
    setMetaTag('name', 'keywords', keywords);

    // 4. Open Graph Sharing Tags
    setMetaTag('property', 'og:title', ogTitle || title);
    setMetaTag('property', 'og:description', ogDescription || description);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', ogUrl || window.location.href);
    setMetaTag('property', 'og:image', ogImage);

    // 5. Twitter Card Sharing Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', ogTitle || title);
    setMetaTag('name', 'twitter:description', ogDescription || description);
    setMetaTag('name', 'twitter:image', ogImage);

  }, [title, description, keywords, ogTitle, ogDescription, ogImage, ogType, ogUrl]);
};

export default useSEO;
