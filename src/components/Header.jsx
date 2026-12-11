import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import skcLogo from "../assets/skc-logo.png";
import { BUSINESS, scrollToSection } from "../data/site.js";
import { scrollToTarget } from "../utils/useCinema.js";
import { PhoneIcon, MenuIcon, CloseIcon, LeafIcon, MailIcon, ArrowRightIcon } from "./ui/Icons.jsx";
import "./Header.css";

const NAV = [
  { id: "menu", label: "Menu" },
  { id: "about", label: "About Us" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hdrRef = useRef(null);

  // Publish the header's height so full-screen sections can sit just below it
  useEffect(() => {
    const el = hdrRef.current;
    if (!el) return undefined;
    const set = () =>
      document.documentElement.style.setProperty("--header-total", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scroll to top when moving to a different route
  useEffect(() => {
    if (pathname !== "/") {
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }
  }, [pathname]);

  // Add a shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id) => {
    setMenuOpen(false);
    scrollToSection(id, { navigate, pathname });
  };

  const goHome = () => {
    setMenuOpen(false);
    if (pathname === "/") scrollToTarget(0);
  };

  return (
    <header ref={hdrRef} className={`hdr ${scrolled ? "is-scrolled" : ""}`}>
      {/* Top strip */}
      <div className="hdr__strip">
        <div className="wrap hdr__strip-inner">
          <span className="hdr__strip-item">
            <LeafIcon /> {BUSINESS.tagline} · Since {BUSINESS.since}
          </span>
          <span className="hdr__strip-contact">
            <a href={BUSINESS.phones[0].href}>
              <PhoneIcon /> {BUSINESS.phones[0].display}
            </a>
            <a href={`mailto:${BUSINESS.email}`}>
              <MailIcon /> {BUSINESS.email}
            </a>
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div className="wrap hdr__bar">
        <Link to="/" className="hdr__brand" onClick={goHome}>
          <img src={skcLogo} alt="" className="hdr__logo" />
          <span className="hdr__brand-text">
            <span className="hdr__name">
              Srivatsasa &amp; Koundinya <span>Caterers</span>
            </span>
            <span className="hdr__tag">{BUSINESS.tagline}</span>
          </span>
        </Link>

        <nav className="hdr__nav" aria-label="Main">
          <Link
            to="/"
            onClick={goHome}
            className={`hdr__link ${pathname === "/" ? "is-active" : ""}`}
          >
            Home
          </Link>
          {NAV.map((n) => (
            <button key={n.id} type="button" className="hdr__link" onClick={() => goTo(n.id)}>
              {n.label}
            </button>
          ))}
        </nav>

        <Link to="/booking" className="btn btn--gold btn--shine hdr__cta" onClick={() => setMenuOpen(false)}>
          Book Now <ArrowRightIcon />
        </Link>

        <button
          type="button"
          className="hdr__toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`hdr__drawer ${menuOpen ? "is-open" : ""}`}>
        <div className="wrap hdr__drawer-inner">
          <Link to="/" onClick={goHome} className="hdr__drawer-link">
            Home
          </Link>
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              className="hdr__drawer-link"
              onClick={() => goTo(n.id)}
            >
              {n.label}
            </button>
          ))}
          <Link to="/booking" className="btn btn--gold hdr__drawer-cta" onClick={() => setMenuOpen(false)}>
            Book Your Feast <ArrowRightIcon />
          </Link>
          <a href={BUSINESS.phones[0].href} className="btn btn--outline hdr__drawer-cta">
            <PhoneIcon /> Call {BUSINESS.phones[0].display}
          </a>
        </div>
      </div>
    </header>
  );
}
