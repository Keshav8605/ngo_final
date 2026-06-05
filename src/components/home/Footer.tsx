"use client";


import Link from "next/link";

const quickLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Programs", href: "/#programs" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Events", href: "/#events" },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/#contact" },
];

const programLinks = [
  { label: "Education Support", href: "/programs/education" },
  { label: "Menstrual Hygiene", href: "/programs/hygiene" },
  { label: "Healthcare", href: "/programs/healthcare" },
  { label: "Specially Abled Support", href: "/programs/specially-abled" },
  { label: "Women Empowerment", href: "/programs/women-empowerment" },
  { label: "Environment", href: "/programs/environment" },
  { label: "Relief to Empowerment", href: "/programs/disaster-relief" },
  { label: "Community & Sports", href: "/programs/community-sports" },
];

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              <img
                src="/images/logo.png"
                alt="Aksham Kalyan Sansthan"
                style={{
                  width: "60px",
                  height: "60px",
                  objectFit: "contain",
                }}
              />

              <h4>Aksham Kalyan Sansthan</h4>
            </div>

            <p>
              A registered Indian NGO dedicated to education,
              healthcare, women empowerment, environmental
              sustainability, disaster relief, and community
              development.
            </p>

            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>

              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>

              <a href="#" aria-label="X">
                <i className="fab fa-x-twitter"></i>
              </a>

              <a href="#" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>

              <a href="#" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4>Quick Links</h4>

            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <i className="fas fa-chevron-right"></i>
                    {" "}
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4>Our Programs</h4>

            <ul className="footer-links">
              {programLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>
                    <i className="fas fa-chevron-right"></i>
                    {" "}
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4>Stay Connected</h4>

            <p>
              Subscribe to our newsletter and stay updated
              with our latest initiatives and impact stories.
            </p>

            <form
              className="footer-newsletter-input"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing!");
              }}
            >
              <input
                type="email"
                placeholder="Your email address"
                required
              />

              <button type="submit">
                Subscribe
              </button>
            </form>

            <div style={{ marginTop: "20px" }}>
              <Link
                href="/#donate"
                className="btn-solid"
              >
                <i className="fas fa-heart"></i>
                {" "}
                Donate Now
              </Link>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Aksham Kalyan Sansthan.
            All Rights Reserved.
          </p>

          <p>
            Designed with ❤️ for social impact |
            {" "}
            <a href="#">Privacy Policy</a>
            {" · "}
            <a href="#">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}