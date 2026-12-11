import React from "react";
import founderImage from "../assets/founder.jpg";
import SectionHeading from "./ui/SectionHeading.jsx";
import CountUp from "./ui/CountUp.jsx";
import { FlameIcon, LeafIcon, HeartIcon, CheckIcon, QuoteIcon } from "./ui/Icons.jsx";
import "./Heritage.css";

const VALUES = [
  {
    icon: FlameIcon,
    title: "Devotion",
    text: "Every meal is prepared with sacred rituals and prayers, honoring ancient Vedic traditions passed down through generations.",
  },
  {
    icon: LeafIcon,
    title: "Authenticity",
    text: "We use only traditional recipes documented in ancient scriptures, maintaining the purity of food.",
  },
  {
    icon: HeartIcon,
    title: "Love",
    text: "Each dish is crafted with the same love and care as cooking for our own family.",
  },
];

const OCCASIONS = ["Weddings", "Birthday Parties", "Get-togethers", "Corporate Events"];

const STATS = [
  { value: "38+", label: "Years Experience" },
  { value: "10k+", label: "Events Catered" },
  { value: "100%", label: "Authentic Recipes" },
];

export default function Heritage() {
  return (
    <section id="about" className="hg">
      <div className="wrap">
        <SectionHeading eyebrow="Our Foundation" title="Heritage & Values" />

        {/* Founder story */}
        <div className="hg-story" data-reveal>
          <figure className="hg-photo">
            <div className="hg-photo__arch" data-reveal="wipe">
              <img src={founderImage} alt="Telidevara Rajendra Prasad, founder" loading="lazy" />
            </div>
            <figcaption className="hg-photo__since">
              <span>Since</span>
              <strong>1989</strong>
            </figcaption>
          </figure>

          <div className="hg-copy">
            <span className="hg-copy__kicker">Founder</span>
            <h3 className="hg-copy__name">Telidevara Rajendra Prasad</h3>
            <p>
              Since 1989, Srivatsasa &amp; Koundinya Caterers has specialized in
              authentic South Indian pure vegetarian cuisine in Vanasthalipuram,
              Hyderabad. Trusted by 10,000+ clients, we cater weddings and
              corporate events, delivering traditional taste, ritual purity, and
              professional service.
            </p>

            <p className="hg-copy__label">We cater for</p>
            <ul className="hg-occasions">
              {OCCASIONS.map((o) => (
                <li key={o}>
                  <CheckIcon /> {o}
                </li>
              ))}
            </ul>

            <blockquote className="hg-quote">
              <QuoteIcon />
              <span>Taste of Tradition</span>
            </blockquote>
          </div>
        </div>

        {/* Values */}
        <div className="hg-values">
          {VALUES.map((v, idx) => {
            const Icon = v.icon;
            return (
              <article key={v.title} className="hg-value" data-reveal data-reveal-delay={idx * 0.12}>
                <span className="hg-value__icon">
                  <Icon />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Stats band */}
      <div className="hg-stats">
        <div className="wrap hg-stats__inner">
          {STATS.map((s) => (
            <div key={s.label} className="hg-stat">
              <strong><CountUp value={s.value} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
