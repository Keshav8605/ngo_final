"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "@/components/home/Lightbox";
import "@/styles/gallery.css";

const galleryData = [
  { id: 1, category: "community", src: "/images/shared/community-awareness.jpeg", title: "Community Awareness Drive", catLabel: "Community Events" },
  { id: 2, category: "education", src: "/images/shared/education-books.jpeg", title: "Book Distribution Program", catLabel: "Education" },
  { id: 3, category: "healthcare", src: "/images/shared/healthcare-visit.jpeg", title: "Hospital Patient Care", catLabel: "Healthcare" },
  { id: 4, category: "women", src: "/images/shared/women-gathering.jpeg", title: "Women's Awareness Camp", catLabel: "Women Empowerment" },
  { id: 5, category: "environment", src: "/images/shared/environment-plantation.jpeg", title: "Tree Plantation Drive", catLabel: "Environment" },
  { id: 6, category: "women", src: "/images/shared/hygiene-distribution.jpeg", title: "Hygiene Kit Distribution", catLabel: "Women Empowerment" },
  { id: 7, category: "education", src: "/images/shared/education-kids.jpeg", title: "Stationery Distribution to Children", catLabel: "Education" },
  { id: 8, category: "community", src: "/images/shared/sports-trophy.jpeg", title: "Sports Championship Celebration", catLabel: "Community & Sports" },
  { id: 9, category: "healthcare", src: "/images/shared/healthcare-hospital.jpeg", title: "Hospital Ward Visit", catLabel: "Healthcare" },
  { id: 10, category: "community", src: "/images/shared/community-children.jpeg", title: "Community Outreach with Children", catLabel: "Community Events" },
  { id: 11, category: "community", src: "/images/shared/specially-abled-wheelchair.jpeg", title: "Wheelchair Distribution", catLabel: "Community Events" },
  { id: 12, category: "community", src: "/images/shared/disaster-relief-site.jpeg", title: "Disaster Relief Assessment", catLabel: "Community Events" },
  { id: 13, category: "healthcare", src: "/images/shared/healthcare-ward.jpeg", title: "Hospital Ward Support", catLabel: "Healthcare" },
  { id: 14, category: "community", src: "/images/shared/community-event-indoor.jpeg", title: "Children's Cultural Event", catLabel: "Community Events" },
  { id: 15, category: "women", src: "/images/shared/hygiene-awareness.jpeg", title: "Hygiene Awareness Session", catLabel: "Women Empowerment" },
  { id: 16, category: "community", src: "/images/shared/community-connect.jpeg", title: "Connecting with Children", catLabel: "Community Events" },
  { id: 17, category: "community", src: "/images/shared/community-distribution.jpeg", title: "Community Distribution Drive", catLabel: "Community Events" },
  { id: 18, category: "community", src: "/images/shared/community-event-outdoor.jpeg", title: "Community Outreach Event", catLabel: "Community Events" },
  { id: 19, category: "education", src: "/images/shared/education-stationery.jpeg", title: "Stationery Kit Distribution", catLabel: "Education" },
  { id: 20, category: "women", src: "/images/shared/women-empowerment-event.jpeg", title: "Women's Awareness Event", catLabel: "Women Empowerment" },
  { id: 21, category: "community", src: "/images/shared/community-outreach.jpeg", title: "Grassroots Outreach", catLabel: "Community Events" },
  { id: 22, category: "women", src: "/images/shared/women-empowerment-children.jpeg", title: "Empowering Young Girls", catLabel: "Women Empowerment" },
  { id: 23, category: "community", src: "/images/shared/disaster-relief-distribution.jpeg", title: "Relief Kit Distribution", catLabel: "Community Events" },
  { id: 24, category: "healthcare", src: "/images/shared/healthcare-patient.jpeg", title: "Supporting Patients", catLabel: "Healthcare" }
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredData = activeFilter === "all" ? galleryData : galleryData.filter(item => item.category === activeFilter);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredData.length);
  };

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredData.length) % filteredData.length);
  };

  return (
    <>
      <section className="gallery-hero">
        <Link href="/" className="gallery-back-link">
          <i className="fas fa-arrow-left"></i> Back to Home
        </Link>
        <div className="gallery-hero__content">
          <div className="gallery-hero__badge">
            <i className="fas fa-camera"></i> Our Impact in Pictures
          </div>
          <h1 className="gallery-hero__title">
            Our <span>Impact Gallery</span>
          </h1>
          <p className="gallery-hero__subtitle">
            Every image tells a story of hope, resilience, and transformation. Explore the moments that define who we are and the lives we've touched.
          </p>
          <div className="gallery-hero__stats">
            <div>
              <div className="gallery-hero__stat-number">24+</div>
              <div className="gallery-hero__stat-label">Photos</div>
            </div>
            <div>
              <div className="gallery-hero__stat-number">6</div>
              <div className="gallery-hero__stat-label">Categories</div>
            </div>
            <div>
              <div className="gallery-hero__stat-number">10+</div>
              <div className="gallery-hero__stat-label">Years of Impact</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Tabs */}
          <div className="gallery-filters">
            <button className={`gallery-filter-btn ${activeFilter === "all" ? "active" : ""}`} onClick={() => setActiveFilter("all")}>
              <i className="fas fa-th"></i> All
            </button>
            <button className={`gallery-filter-btn ${activeFilter === "education" ? "active" : ""}`} onClick={() => setActiveFilter("education")}>
              <i className="fas fa-graduation-cap"></i> Education
            </button>
            <button className={`gallery-filter-btn ${activeFilter === "healthcare" ? "active" : ""}`} onClick={() => setActiveFilter("healthcare")}>
              <i className="fas fa-heartbeat"></i> Healthcare
            </button>
            <button className={`gallery-filter-btn ${activeFilter === "women" ? "active" : ""}`} onClick={() => setActiveFilter("women")}>
              <i className="fas fa-female"></i> Women Empowerment
            </button>
            <button className={`gallery-filter-btn ${activeFilter === "environment" ? "active" : ""}`} onClick={() => setActiveFilter("environment")}>
              <i className="fas fa-seedling"></i> Environment
            </button>
            <button className={`gallery-filter-btn ${activeFilter === "community" ? "active" : ""}`} onClick={() => setActiveFilter("community")}>
              <i className="fas fa-users"></i> Community Events
            </button>
          </div>

          {/* Gallery Grid */}
          <div className="gallery-full-grid">
            {filteredData.map((item, index) => {
              // Replicating original feature sizes for variety (when 'all' is active)
              let childClass = "";
              if (activeFilter === "all") {
                if (item.id === 1) childClass = "col-span-2 row-span-2";
                if (item.id === 5) childClass = "col-span-2";
                if (item.id === 9) childClass = "row-span-2";
                if (item.id === 14) childClass = "col-span-2";
                if (item.id === 18) childClass = "col-span-2 row-span-2";
              }

              return (
                <div key={item.id} className={`gallery-full-card ${childClass}`} onClick={() => openLightbox(index)}>
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <div className="gallery-full-card__overlay">
                    <span className="gallery-full-card__category">{item.catLabel}</span>
                    <h4 className="gallery-full-card__title">{item.title}</h4>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Count */}
          <div className="gallery-count-badge">
            <span>
              <i className="fas fa-images"></i> Showing <strong>{filteredData.length}</strong> of {galleryData.length} moments
            </span>
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-[80px] text-center bg-gradient-to-br from-[#0a2520] via-[#0f3028] to-[#0a1820]">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-heading text-[clamp(1.5rem,3vw,2.2rem)] font-bold text-white mb-4">
            Want to Be Part of Our Next Story?
          </h2>
          <p className="text-base text-white/60 mb-8 max-w-[500px] mx-auto">
            Join us as a volunteer, donor, or partner and help us create more moments of impact.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/#donate" className="btn-solid btn-orange px-9 py-4">
              <i className="fas fa-heart"></i> Donate Now
            </Link>
            <Link href="/#contact" className="btn-secondary px-9 py-4">
              <i className="fas fa-users"></i> Get Involved
            </Link>
          </div>
        </div>
      </section>

      <Lightbox
        src={filteredData[currentImageIndex]?.src || null}
        title={filteredData[currentImageIndex]?.title}
        category={filteredData[currentImageIndex]?.catLabel}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </>
  );
}
