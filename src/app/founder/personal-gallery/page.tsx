"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "@/components/home/Lightbox";

const galleryImages = [
  "25", "26", "27", "28", "37", "38", "39", "40", "41", "42", "43", "44",
  "29", "30", "31", "32", "33", "34", "35", "36", "45", "46", "47", "48", "49"
].map(num => `/images/founder/founder-${num}.jpeg`);

export default function PersonalGalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  return (
    <>
      <div className="bg-[#FFFBF5] min-h-screen pb-20">
        {/* Navigation */}
        <nav className="bg-white py-4 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            <Link href="/founder" className="flex items-center gap-3 group">
              <i className="fas fa-arrow-left text-brand-orange group-hover:-translate-x-1 transition-transform"></i>
              <span className="font-bold text-lg text-brand-dark">Back to Profile</span>
            </Link>
            <div className="text-right">
              <h1 className="font-heading font-bold text-brand-dark">Personal Gallery</h1>
              <p className="text-xs text-brand-orange uppercase tracking-widest font-bold">Dr. Ekta Dhariwal</p>
            </div>
          </div>
        </nav>

        {/* Gallery Header */}
        <header className="py-20 text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-5xl font-heading font-bold text-brand-dark mb-6">A Legacy in Frames</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Explore a curated collection of moments, achievements, and documentation that define Dr. Ekta Dhariwal's commitment to social impact and academic excellence.
            </p>
            <div className="w-20 h-1 bg-brand-orange mx-auto mt-6 rounded-full opacity-60 mb-12"></div>
            <h3 className="text-3xl font-heading font-bold text-brand-dark">Achievements</h3>
          </div>
        </header>

        {/* Gallery Grid */}
        <main className="max-w-7xl mx-auto px-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryImages.map((src, index) => (
              <div key={index} className="gallery-item block transition-all duration-400 ease-[cubic-bezier(0.165,0.84,0.44,1)]">
                <img
                  src={src}
                  alt={`Achievement ${index + 1}`}
                  className="w-full shadow-sm hover:shadow-xl transition-all cursor-zoom-in rounded-lg"
                  onClick={() => openLightbox(index)}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </main>
      </div>

      <Lightbox
        src={galleryImages[currentImageIndex]}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </>
  );
}
