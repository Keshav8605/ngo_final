"use client";

import { useEffect, useRef, useState } from 'react';

// 1. Reusable TypeScript Interface
type StatItem = {
  id: string;
  icon: string;
  target: number;
  suffix: string;
  label: string;
};

// 2. Extracted Data Array
const statsData: StatItem[] = [
  { id: 'lives', icon: 'fas fa-heart', target: 22000, suffix: '+', label: 'Transforming Lives' },
  { id: 'resources', icon: 'fas fa-school', target: 5500, suffix: '+', label: 'Learning Resources Provided' },
  { id: 'health', icon: 'fas fa-stethoscope', target: 80, suffix: '+', label: 'Community Health Initiatives' },
  { id: 'green', icon: 'fas fa-leaf', target: 15000, suffix: '+', label: 'Green Initiatives' }
];

export default function ImpactStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  
  // State holds an array of numeric values corresponding to each stat in the data array
  const [counts, setCounts] = useState<number[]>(statsData.map(() => 0));

  // 3. Observer Hook: Trigger Animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Ensures the animation triggers strictly ONCE
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    // Disconnect observer on cleanup to prevent memory leaks
    return () => observer.disconnect();
  }, []);

  // 4. Animation Hook: Handle requestAnimationFrame
  useEffect(() => {
    if (!isVisible) return;

    let animationFrameId: number;
    const duration = 2000;
    const startTime = performance.now();

    const updateCounters = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Preserve exact ease-out cubic formula from original main.js
      const eased = 1 - Math.pow(1 - progress, 3);
      
      // Calculate new values for all 4 counters simultaneously
      const newCounts = statsData.map(stat => Math.floor(eased * stat.target));
      setCounts(newCounts);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(updateCounters);
      } else {
        // Force state to exact targets at the end to prevent mathematical rounding errors
        setCounts(statsData.map(stat => stat.target));
      }
    };

    animationFrameId = window.requestAnimationFrame(updateCounters);

    // Cancel animation frame on unmount
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isVisible]);

  return (
    <section className="stats-section section-padding-sm" id="stats" ref={sectionRef}>
      <div className="container">
        {/* Reveal class toggled via isVisible state */}
        <div className={`stats-container reveal ${isVisible ? 'active' : ''}`}>
          {statsData.map((stat, index) => (
            <div className="stat-item" key={stat.id}>
              <div className="stat-icon">
                <i className={stat.icon} aria-hidden="true"></i>
              </div>
              <div className="stat-number">
                <span className="counter">
                  {/* Native React locale formatting replaces toLocaleString in vanilla JS */}
                  {counts[index].toLocaleString('en-IN')}
                  
                  {/* Append suffix conditionally only when target is reached (matches original JS behavior) */}
                  {counts[index] === stat.target && stat.suffix && (
                    <span className="counter-suffix">{stat.suffix}</span>
                  )}
                </span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
