"use client";

import Link from 'next/link';
import { useReveal } from '@/lib/useReveal';

export default function About() {
  const { ref: imageRef, isVisible: isImageVisible } = useReveal<HTMLDivElement>();
  const { ref: textRef, isVisible: isTextVisible } = useReveal<HTMLDivElement>();
  const { ref: founderRef, isVisible: isFounderVisible } = useReveal<HTMLDivElement>();

  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="about-grid">
          
          {/* Image */}
          <div
            ref={imageRef}
            className={`about-image-wrapper reveal-left ${isImageVisible ? 'active' : ''}`}
          >
            <div className="about-image">
              <img src="/images/hero/hero-01.jpeg" alt="Community Gathering" />
            </div>
            <div className="about-experience-badge">
              <div className="years">10+</div>
              <div className="label">Years of Service</div>
            </div>
          </div>

          {/* Text */}
          <div
            ref={textRef}
            className={`reveal-right ${isTextVisible ? 'active' : ''}`}
          >
            <div className="section-label" style={{ fontSize: '0.95rem' }}>
              Who We Are
            </div>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)' }}>
              Service, Compassion, and Community Growth
            </h2>
            <div className="about-text">
              <p>
                <strong>Aksham Kalyan Sansthan</strong> is a registered non-governmental organization based in Kota, Rajasthan (India), dedicated to creating meaningful and lasting social impact. It works in education, healthcare, women empowerment, environmental conservation, and disaster relief, striving to improve the quality of life for underserved communities through compassionate service and inclusive development initiatives.
              </p>
              <div className="mission-vision">
                <div className="mv-card">
                  <h4>
                    <i className="fas fa-bullseye" style={{ color: 'var(--primary)' }}></i> Our Mission
                  </h4>
                  <p>
                    To empower marginalized communities through sustainable education, accessible healthcare, and skill development initiatives. We aim to create opportunities that promote self-reliance, dignity, and lasting social progress while helping individuals and families build stronger, healthier, and more resilient futures.
                  </p>
                </div>
                <div className="mv-card">
                  <h4>
                    <i className="fas fa-eye" style={{ color: 'var(--primary-dark)' }}></i> Our Vision
                  </h4>
                  <p>
                    A society where every individual, regardless of background, has equal access to opportunities, enabling them to live with dignity, achieve personal growth, and contribute to a more inclusive, compassionate, and sustainable future.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Founder Block */}
        <div
          ref={founderRef}
          className={`founder-block reveal ${isFounderVisible ? 'active' : ''}`}
          style={{ alignItems: 'center' }}
        >
          <img
            src="/images/team/team-02.jpeg"
            alt="Dr. Ekta Dhariwal — Founder & President"
            className="founder-img"
            style={{ width: '200px', height: '200px' }}
          />
          <div className="founder-text">
            <div className="section-label" style={{ fontSize: '0.95rem' }}>
              The Face behind the Journey
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              Dr. Ekta Dhariwal
            </h3>
            <p className="founder-title">
              Founder & President, Aksham Kalyan Sansthan
            </p>
            <p style={{ color: 'var(--text-body)', lineHeight: 1.8, marginBottom: '20px', textAlign: 'justify', hyphens: 'auto' }}>
              A passionate academician, committed social reformer, and a steadfast advocate for marginalized communities, Dr. Dhariwal’s visionary leadership has positively transformed thousands of lives across the Hadoti region of Rajasthan. What began as a humble vision to spread hope has grown into a powerful movement rooted in compassion, empowerment, and inclusive development
            </p>
            <div className="team-social" style={{ marginBottom: '24px' }}>
              <a href="https://youtube.com/@drektadhariwal4683?si=5SnGBKnO6lWNqwmJ" target="_blank" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://www.facebook.com/share/1FQBSZDQJ2/?mibextid=wwXIfr" target="_blank" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/dhariwalekta?igsh=MWNkMDgzaDZiczluMg%3D%3D&utm_source=qr" target="_blank" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.linkedin.com/in/dr-ekta-dhariwal-8b1a44213?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://x.com/dhariwalekta?s=11&t=fsXDHnCF7nAvprUDYaRjEQ" target="_blank" aria-label="X (Twitter)">
                <i className="fab fa-x-twitter"></i>
              </a>
            </div>
            <Link
              href="/founder"
              className="btn-solid"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              Read Full Profile <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
