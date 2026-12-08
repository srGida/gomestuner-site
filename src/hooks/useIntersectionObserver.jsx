import { useState, useEffect, useRef } from 'react';

export function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const targetRef = useRef(null);

  useEffect(() => {
    const rootElement = document.getElementById('mobile-snap-wrapper');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (options.triggerOnce !== false && targetRef.current) {
          observer.unobserve(targetRef.current);
        }
      } else {
        if (options.triggerOnce === false) {
          setIsIntersecting(false);
        }
      }
    }, {
      root: rootElement || options.root || null,
      rootMargin: options.rootMargin || '0px',
      threshold: options.threshold || 0.15,
      ...options
    });

    const currentRef = targetRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [options.threshold, options.root, options.rootMargin, options.triggerOnce]);

  return [targetRef, isIntersecting];
}
