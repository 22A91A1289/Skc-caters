import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import heroBackground from "../assets/hero-background.jpg";
import sweetsImg from "../assets/Sweets.jpg";
import breakfastImg from "../assets/Breakfast.jpg";
import riceImg from "../assets/Flavouredrice.jpg";
import { BUSINESS, scrollToSection } from "../data/site.js";
import { PhoneIcon, ArrowRightIcon, LeafIcon, StarIcon } from "./ui/Icons.jsx";
import "./Hero.css";

const PLATES = [
  { src: riceImg, label: "Flavoured Rice", cls: "hero__plate--a" },
  { src: sweetsImg, label: "Sweets", cls: "hero__plate--b" },
  { src: breakfastImg, label: "Breakfast", cls: "hero__plate--c" },
];

export default function Hero() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const goTo = (id) => scrollToSection(id, { navigate, pathname });

  return (
    <section className="hero" aria-label="Traditional Telugu Brahmin catering">
      <img
        className="hero__bg"
        src={heroBackground}
        alt=""
        loading="eager"
        fetchPriority="high"
      />
      <div className="hero__shade" aria-hidden="true" />

      <div className="wrap hero__inner">
        <div className="hero__copy">
          <span className="hero__badge">
            <LeafIcon /> {BUSINESS.tagline} · Since {BUSINESS.since}
          </span>

          <h1 className="hero__title">
            Traditional South &amp; North Indian <em>Catering</em>
          </h1>

          <p className="hero__tagline">Pure, Authentic &amp; Divine.</p>

          <p className="hero__desc">
            Serving 100% pure vegetarian, authentic Satvik cuisine for your
            auspicious occasions — cooked with devotion, served with love.
          </p>

          <div className="hero__ctas">
            <button type="button" className="btn btn--gold" onClick={() => goTo("contact")}>
              Enquire Now <PhoneIcon />
            </button>
            <button type="button" className="btn btn--ghost-light" onClick={() => goTo("menu")}>
              View Menu <ArrowRightIcon />
            </button>
          </div>

          <dl className="hero__stats">
            <div>
              <dt>38+</dt>
              <dd>Years of service</dd>
            </div>
            <div>
              <dt>10k+</dt>
              <dd>Events catered</dd>
            </div>
            <div>
              <dt>
                4.9 <StarIcon />
              </dt>
              <dd>Family rating</dd>
            </div>
          </dl>
        </div>

        <div className="hero__plates" aria-hidden="true">
          {PLATES.map((p) => (
            <figure key={p.label} className={`hero__plate ${p.cls}`}>
              <img src={p.src} alt="" />
              <figcaption>{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <span className="edge-scallop" style={{ "--edge": "var(--cream-100)" }} />
    </section>
  );
}
