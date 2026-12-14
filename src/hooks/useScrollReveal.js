import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(options = { threshold: 0.05 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: options.threshold, rootMargin: '60px 0px 40px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [options.threshold]);

  return { ref, isVisible };
}
