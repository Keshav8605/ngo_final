"use client";

import { galleryData } from "@/data/gallery";

export default function Gallery() {
  return (
    <section className="gallery-section section-padding">
      <div className="container">
        <div
  style={{
    textAlign: "center",
    marginBottom: "60px",
  }}
>
  <div className="section-label">
    Gallery
  </div>

  <h2 className="section-title">
    Moments of Impact & Hope
  </h2>

  <p className="section-subtitle">
    Every photograph tells a story of transformation,
    empowerment, and community growth.
  </p>
</div>

        <div className="gallery-masonry">
          {galleryData.map((item) => (
            <div
  key={item.id}
  className={`gallery-card ${item.sizeClass || ""}`}
>
  <img src={item.src} alt={item.title} />

  <div className="gallery-card__overlay">
    <span className="gallery-card__category">
      {item.category}
    </span>

    <h4 className="gallery-card__title">
      {item.title}
    </h4>
  </div>
</div>
          ))}
        </div>
      </div>
    </section>
  );
}