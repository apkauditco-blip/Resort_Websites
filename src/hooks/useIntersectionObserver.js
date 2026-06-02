import { useEffect, useRef, useState } from 'react';

/**
 * Custom React hook to observe when an element enters the viewport.
 * Useful for triggering fade-in and slide-up animations on scroll.
 * 
 * @param {Object} options - IntersectionObserver configuration options
 * @param {boolean} options.triggerOnce - If true, stops observing after entering the viewport once
 * @param {number} options.threshold - Numeric value indicating percent of element visible before trigger
 * @param {string} options.rootMargin - Margin around the root element
 * @returns {Array} [React.RefObject, boolean] - Element ref and intersection status
 */
export const useIntersectionObserver = (options = {}) => {
  const { triggerOnce = true, threshold = 0.15, rootMargin = '0px', root = null } = options;
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (triggerOnce) {
          observer.unobserve(currentElement);
        }
      } else {
        if (!triggerOnce) {
          setIsIntersecting(false);
        }
      }
    }, { threshold, rootMargin, root });

    observer.observe(currentElement);

    return () => {
      if (currentElement && !triggerOnce) {
        observer.unobserve(currentElement);
      }
    };
  }, [threshold, rootMargin, root, triggerOnce]);

  return [elementRef, isIntersecting];
};

export default useIntersectionObserver;
