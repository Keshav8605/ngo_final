"use client";

import { useEffect } from "react";

interface LightboxProps {
  src: string | null;
  alt?: string;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  category?: string;
  onNext?: () => void;
  onPrev?: () => void;
}

export default function Lightbox({ src, alt = "Lightbox Image", isOpen, onClose, title, category, onNext, onPrev }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && onNext) onNext();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !src) return null;

  return (
    <div className="lightbox-premium active" style={{ display: 'flex', zIndex: 9999 }}>
      <div className="lightbox-premium__backdrop" onClick={onClose}></div>
      <button className="lightbox-premium__close" aria-label="Close lightbox" onClick={onClose}>
        <i className="fas fa-times"></i>
      </button>
      
      {onPrev && (
        <button className="lightbox-premium__nav lightbox-premium__nav--prev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); onPrev(); }}>
          <i className="fas fa-chevron-left"></i>
        </button>
      )}
      {onNext && (
        <button className="lightbox-premium__nav lightbox-premium__nav--next" aria-label="Next image" onClick={(e) => { e.stopPropagation(); onNext(); }}>
          <i className="fas fa-chevron-right"></i>
        </button>
      )}
      
      <div className="lightbox-premium__content" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={alt} />
        {(title || category) && (
          <div className="lightbox-premium__caption">
            {category && <span className="lightbox-premium__category">{category}</span>}
            {title && <h4 className="lightbox-premium__title">{title}</h4>}
          </div>
        )}
      </div>
    </div>
  );
}
