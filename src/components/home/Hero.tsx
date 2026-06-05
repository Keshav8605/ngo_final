"use client";

import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let scrollTicking = false;

    const handleScroll = () => {
      // Throttle scroll events for optimal performance
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          if (heroImgRef.current) {
            const scrollY = window.scrollY;
            
            // Only calculate parallax if the hero section is in the viewport
            if (scrollY < window.innerHeight) {
              // Direct DOM manipulation via ref avoids triggering React re-renders on every scroll tick
              heroImgRef.current.style.transform = `scale(1.04) translateY(${scrollY * 0.18}px)`;
            }
          }
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    };

    // Attach passive listener for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup listener on unmount to prevent memory leaks
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="hero-image-section" id="hero">
      <img
        ref={heroImgRef}
        src="/images/hero/hero-02.jpeg"
        alt="Aksham Kalyan Sansthan community gathering — spreading hope and joy"
        loading="eager"
      />
    </section>
  );
}
