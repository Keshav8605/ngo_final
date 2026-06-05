"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('');

  // 1. Scroll and Resize Logic
  useEffect(() => {
    let scrollTicking = false;

    const handleScroll = () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          // Sticky Navbar State
          setIsScrolled(scrollY > 60);

          // Active Section Highlighting
          const sections = document.querySelectorAll('section[id]');
          const scrollOffset = scrollY + 100;

          let currentSection = '';
          sections.forEach((section) => {
            const sectionTop = (section as HTMLElement).offsetTop;
            const sectionHeight = (section as HTMLElement).offsetHeight;
            const sectionId = section.getAttribute('id') || '';

            if (scrollOffset >= sectionTop && scrollOffset < sectionTop + sectionHeight) {
              currentSection = sectionId;
            }
          });

          setActiveSection(currentSection);
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    };

    const handleResize = () => {
      // Auto-close mobile menu if resized to desktop width
      if (window.innerWidth > 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    // Initial check on mount
    handleScroll();

    // Attach passive listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    // Cleanup listeners
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen]);

  // 2. Body Scroll Locking Logic
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    // Cleanup to prevent zombie scroll-locks
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // 3. Handlers
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    closeMobileMenu();

    // Smooth scroll interception for same-page anchors
    if (targetId.startsWith('#') && window.location.pathname === '/') {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <Link href="/" className="nav-logo" onClick={closeMobileMenu}>
            <img src="/images/logo.png" alt="Aksham Kalyan Sansthan Logo" />
            <div className="nav-logo-text">
              Aksham Kalyan Sansthan
              <span>Empowering Lives, Enabling Dignity</span>
            </div>
          </Link>

          <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
            <Link
              href="/#about"
              onClick={(e) => handleLinkClick(e, '#about')}
              style={activeSection === 'about' ? { color: 'var(--primary)', opacity: 1 } : {}}
              aria-current={activeSection === 'about' ? 'page' : undefined}
            >
              About
            </Link>
            <Link
              href="/#programs"
              onClick={(e) => handleLinkClick(e, '#programs')}
              style={activeSection === 'programs' ? { color: 'var(--primary)', opacity: 1 } : {}}
              aria-current={activeSection === 'programs' ? 'page' : undefined}
            >
              Our Work
            </Link>
            <Link
              href="/#gallery"
              onClick={(e) => handleLinkClick(e, '#gallery')}
              style={activeSection === 'gallery' ? { color: 'var(--primary)', opacity: 1 } : {}}
              aria-current={activeSection === 'gallery' ? 'page' : undefined}
            >
              Gallery
            </Link>
            <Link
              href="/#events"
              onClick={(e) => handleLinkClick(e, '#events')}
              style={activeSection === 'events' ? { color: 'var(--primary)', opacity: 1 } : {}}
              aria-current={activeSection === 'events' ? 'page' : undefined}
            >
              Events
            </Link>
            <Link
              href="/#team"
              onClick={(e) => handleLinkClick(e, '#team')}
              style={activeSection === 'team' ? { color: 'var(--primary)', opacity: 1 } : {}}
              aria-current={activeSection === 'team' ? 'page' : undefined}
            >
              Team
            </Link>
            <Link
              href="/#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              style={activeSection === 'contact' ? { color: 'var(--primary)', opacity: 1 } : {}}
              aria-current={activeSection === 'contact' ? 'page' : undefined}
            >
              Contact
            </Link>

            <Link
              href="/#donate"
              className="nav-donate-btn"
              onClick={(e) => handleLinkClick(e, '#donate')}
            >
              Donate <i className="fas fa-heart" aria-hidden="true"></i>
            </Link>
            <Link
              href="/#involved"
              className="nav-join-btn"
              onClick={(e) => handleLinkClick(e, '#involved')}
            >
              <i className="fas fa-users" aria-hidden="true"></i> Join Us
            </Link>
          </div>

          <div
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') toggleMobileMenu();
            }}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-overlay ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      ></div>
    </>
  );
}
