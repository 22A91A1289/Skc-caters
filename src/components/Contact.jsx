import React, { useState } from "react";
import toast from "react-hot-toast";
import { submitEnquiry } from "../api/enquiry";
import { BUSINESS } from "../data/site.js";
import SectionHeading from "./ui/SectionHeading.jsx";
import SocialLinks from "./ui/SocialLinks.jsx";
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, SendIcon } from "./ui/Icons.jsx";
import "./Contact.css";

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", placeholder: "Enter your name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "your.email@example.com", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+91 98765 43210", autoComplete: "tel" },
  { name: "subject", label: "Subject", type: "text", placeholder: "Wedding, housewarming, puja…" },
];

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      await submitEnquiry({ ...formData, source: "skconline.in" });
      setStatus({ type: "success", message: "Thank you! Your enquiry has been sent — we'll get back to you soon." });
      toast.success("Message sent successfully 📩");
      setFormData(EMPTY);
    } catch (err) {
      const errorMessage = err?.message || "Something went wrong.";
      setStatus({ type: "error", message: errorMessage });
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="ct">
      <div className="wrap">
        <SectionHeading
          eyebrow="Contact Us"
          title="Get in Touch"
          lead="We're here to answer your questions and help plan your perfect event."
        />

        <div className="ct-grid">
          {/* Info card */}
          <aside className="ct-info" data-reveal>
            <h3 className="ct-info__title">Contact Information</h3>

            <ul className="ct-info__list">
              <li>
                <span className="ct-info__icon"><PhoneIcon /></span>
                <div>
                  <h4>Phone Number</h4>
                  {BUSINESS.phones.map((p) => (
                    <a key={p.href} href={p.href}>{p.display}</a>
                  ))}
                </div>
              </li>
              <li>
                <span className="ct-info__icon"><MailIcon /></span>
                <div>
                  <h4>Email Address</h4>
                  <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
                </div>
              </li>
              <li>
                <span className="ct-info__icon"><MapPinIcon /></span>
                <div>
                  <h4>Office Address</h4>
                  <a href={BUSINESS.mapsLink} target="_blank" rel="noopener noreferrer">
                    {BUSINESS.address}
                  </a>
                </div>
              </li>
              <li>
                <span className="ct-info__icon"><ClockIcon /></span>
                <div>
                  <h4>Working Hours</h4>
                  {BUSINESS.hours.map((h) => (
                    <p key={h.days}>
                      {h.days}: {h.time}
                    </p>
                  ))}
                  <p className="ct-info__note">Available 24/7 for bookings</p>
                </div>
              </li>
            </ul>

            <div className="ct-info__follow">
              <h4>Follow Us</h4>
              <p>Stay connected for updates, recipes, and special offers</p>
              <SocialLinks className="social-links--dark" />
            </div>
          </aside>

          {/* Form card */}
          <div className="ct-form-card">
            <h3 className="ct-form-card__title">Send Us a Message</h3>
            <p className="ct-form-card__sub">
              Tell us about your occasion and guest count — we'll suggest the perfect menu.
            </p>

            <form className="ct-form" data-reveal data-reveal-delay="0.12" onSubmit={handleSubmit}>
              {FIELDS.map((f) => (
                <label key={f.name} className="ct-field">
                  <span className="ct-field__label">
                    {f.label} <em>*</em>
                  </span>
                  <input
                    type={f.type}
                    name={f.name}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    value={formData[f.name]}
                    onChange={handleChange}
                    required
                  />
                </label>
              ))}

              <label className="ct-field ct-field--full">
                <span className="ct-field__label">
                  Message <em>*</em>
                </span>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell us about your requirements…"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </label>

              <div className="ct-field--full">
                <button type="submit" className="btn btn--primary ct-submit" disabled={loading}>
                  <SendIcon />
                  {loading ? "Sending…" : "Send Message"}
                </button>
                {status.message && (
                  <p className={`ct-status ct-status--${status.type}`} role="status">
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="ct-map">
          <iframe
            src={BUSINESS.mapsEmbed}
            loading="lazy"
            title="SKC Caterers location map"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
