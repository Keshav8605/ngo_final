"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: "reveal" | "reveal-left" | "reveal-right";
  delayClass?: string;
  className?: string;
}

export default function ScrollReveal({
  children,
  variant = "reveal",
  delayClass = "",
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const variantStyles = {
    reveal: `opacity-0 translate-y-9 transition-all duration-750 ease-[cubic-bezier(0.4,0,0.2,1)]`,
    "reveal-left": `opacity-0 -translate-x-12 transition-all duration-750 ease-[cubic-bezier(0.4,0,0.2,1)]`,
    "reveal-right": `opacity-0 translate-x-12 transition-all duration-750 ease-[cubic-bezier(0.4,0,0.2,1)]`,
  };

  const activeStyles = isActive ? "opacity-100 translate-x-0 translate-y-0" : "";

  return (
    <div
      ref={ref}
      className={`${variantStyles[variant]} ${activeStyles} ${delayClass} ${className}`}
    >
      {children}
    </div>
  );
}
