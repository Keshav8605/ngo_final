import { useEffect, useRef, useState } from 'react';

// Define options to allow overrides, while setting defaults that match your legacy main.js
interface UseRevealOptions extends IntersectionObserverInit {
  triggerOnce?: boolean;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(options: UseRevealOptions = {}) {
  // Apply defaults matching the original legacy vanilla JS behavior
  const { 
    threshold = 0.12, 
    rootMargin = '0px 0px -40px 0px', 
    triggerOnce = true 
  } = options;
  
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    // Store ref.current in a variable so cleanup function references the correct element
    const element = ref.current;
if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        // Cleanly disconnect observer once triggered to save CPU cycles
        if (triggerOnce) {
          observer.disconnect();
        }
      }
    }, { threshold, rootMargin });

    observer.observe(element);

    // Strict cleanup function prevents memory leaks on unmount
    return () => {
      observer.unobserve(element);
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
}
