import React from "react";
import { Link } from "react-router-dom";
import skcLogo from "../assets/skc-logo.png";
import { BUSINESS } from "../data/site.js";
import SocialLinks from "./ui/SocialLinks.jsx";
import { PhoneIcon, MailIcon, MapPinIcon, CheckIcon } from "./ui/Icons.jsx";
import "./Footer.css";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/menu", label: "Our Menu" },
  { to: "/reviews", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
];

const SERVICES = [
  "Wedding Catering",
  "Religious Ceremonies",
  "Housewarming Events",
  "Corporate Events",
  "Custom Menu Planning",
];

export default function Footer() {
  return (
    <footer className="ft">
      <span className="edge-scallop edge-scallop--top" style={{ "--edge": "var(--maroon-900)" }} />

      <div className="wrap ft__grid">
        {/* Brand */}
        <div className="ft__brand">
          <Link to="/" className="ft__logo-link">
            <img src={skcLogo} alt="" className="ft__logo" />
            <span>
              <strong>Srivatsasa &amp; Koundinya Caterers</strong>
              <em>{BUSINESS.tagline}</em>
            </span>
          </Link>
          <p className="ft__about">
            Authentic Telugu Brahmin satvik cuisine for weddings, ceremonies and
            celebrations across Hyderabad — since {BUSINESS.since}.
          </p>
          <SocialLinks />
        </div>

        {/* Quick links */}
        <nav className="ft__col" aria-label="Footer">
          <h4>Quick Links</h4>
          <ul>
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <div className="ft__col">
          <h4>Our Services</h4>
          <ul className="ft__services">
            {SERVICES.map((s) => (
              <li key={s}>
                <CheckIcon /> {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="ft__col">
          <h4>Reach Us</h4>
          <ul className="ft__contact">
            <li>
              <MapPinIcon />
              <a href={BUSINESS.mapsLink} target="_blank" rel="noopener noreferrer">
                {BUSINESS.address}
              </a>
            </li>
            <li>
              <PhoneIcon />
              <span>
                {BUSINESS.phones.map((p) => (
                  <a key={p.href} href={p.href}>{p.display}</a>
                ))}
              </span>
            </li>
            <li>
              <MailIcon />
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="ft__bottom">
        <div className="wrap ft__bottom-inner">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="ft__made">Cooked with devotion · Served with love</p>
        </div>
      </div>
    </footer>
  );
}
