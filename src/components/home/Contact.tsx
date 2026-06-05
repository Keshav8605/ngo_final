"use client";

import { useReveal } from "@/lib/useReveal";

export default function Contact() {
  const { ref: headerRef, isVisible: headerVisible } =
    useReveal<HTMLDivElement>();

  const { ref: leftRef, isVisible: leftVisible } =
    useReveal<HTMLDivElement>();

  const { ref: formRef, isVisible: formVisible } =
    useReveal<HTMLDivElement>();

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    alert("Message submitted!");
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">

        {/* Header */}
        <div
          ref={headerRef}
          className={`reveal ${headerVisible ? "active" : ""}`}
          style={{ textAlign: "center", marginBottom: "56px" }}
        >
          <div className="section-label">Contact Us</div>

          <h2 className="section-title">
            We'd Love to Hear From You
          </h2>

          <p className="section-subtitle">
            Reach out for partnerships, volunteering opportunities,
            donations, or any questions about our initiatives.
          </p>
        </div>

        <div className="contact-grid">

          {/* LEFT SIDE */}
          <div
            ref={leftRef}
            className={`reveal-left ${leftVisible ? "active" : ""}`}
          >

            {/* Address */}
            <div className="contact-info-card">
              <div className="contact-info-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>

              <div className="contact-info-text">
                <h4>Office Address</h4>

                <p>
                  Aksham Kalyan Sansthan,
                  Kota, Rajasthan, India
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="contact-info-card">
              <div className="contact-info-icon">
                <i className="fab fa-whatsapp"></i>
              </div>

              <div className="contact-info-text">
                <h4>WhatsApp</h4>

                <a
                  href="https://wa.me/9116763564"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +91 9116763564
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="contact-info-card">
              <div className="contact-info-icon">
                <i className="fas fa-envelope"></i>
              </div>

              <div className="contact-info-text">
                <h4>Email</h4>

                <a href="mailto:akshamkalyansansthan2016@gmail.com">
                  akshamkalyansansthan2016@gmail.com
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="contact-info-card">
              <div className="contact-info-icon">
                <i className="fas fa-clock"></i>
              </div>

              <div className="contact-info-text">
                <h4>Working Hours</h4>

                <p>
                  Monday - Saturday
                  <br />
                  10:00 AM - 6:00 PM
                </p>
              </div>
            </div>

            {/* Map */}
            <div className="contact-map">
              <iframe
                src="https://maps.google.com/maps?q=25.2011140,75.8557848&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div
            ref={formRef}
            className={`contact-form reveal-right ${
              formVisible ? "active" : ""
            }`}
          >
            <h3>Send Us a Message</h3>

            <form onSubmit={handleSubmit}>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    Full Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    id="phone"
                    placeholder="Enter your phone"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">
                    Subject
                  </label>

                  <select id="subject">
                    <option>
                      General Inquiry
                    </option>

                    <option>
                      Partnership
                    </option>

                    <option>
                      Donation
                    </option>

                    <option>
                      Volunteer
                    </option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  Message
                </label>

                <textarea
                  id="message"
                  rows={6}
                  placeholder="Write your message..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-solid"
              >
                <i className="fas fa-paper-plane"></i>
                {" "}Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}