import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import heroBackground from "../assets/hero-background.jpg";
import sweetsImg from "../assets/Sweets.jpg";
import curryImg from "../assets/Southindiancurries.jpg";
import riceImg from "../assets/Flavouredrice.jpg";
import breakfastImg from "../assets/Breakfast.jpg";
import snacksImg from "../assets/Snacks.jpg";
import sareeImg from "../assets/Saree.jpg";
import { BUSINESS, scrollToSection } from "../data/site.js";
import { ArrowRightIcon, LeafIcon, StarIcon } from "./ui/Icons.jsx";
import CountUp from "./ui/CountUp.jsx";
import "./Hero.css";

/* Full-screen shots; each new one wipes in over the last like a film cut */
const SCENES = [
  { src: heroBackground, title: "The Banana-Leaf Feast", note: "Served the way it was meant to be", wipe: "circle" },
  { src: sweetsImg, title: "Festive Sweets", note: "Ghee-rich, fresh from the kadai", wipe: "right" },
  { src: curryImg, title: "Slow-Simmered Curries", note: "Curry leaves, red chillies, patience", wipe: "up" },
  { src: riceImg, title: "Flavoured Rice", note: "Fragrant, golden, generous", wipe: "circle" },
  { src: breakfastImg, title: "Morning Tiffins", note: "Crisp, soft, steaming hot", wipe: "diagonal" },
];

const SCENE_MS = 6500;

const HEADLINE = [["Where", "every"], ["craving", "finds"], ["its", "feast."]];

/* Floating "plates" that drift with the mouse and scroll for depth (desktop) */
const PLATES = [
  { src: sareeImg, pos: "52% 26%", cls: "hero__plate--a", depth: 26, label: "Laddu" },
  { src: snacksImg, pos: "76% 70%", cls: "hero__plate--b", depth: 40, label: "Murukulu" },
  { src: breakfastImg, pos: "73% 84%", cls: "hero__plate--c", depth: 60, label: "" },
];

export default function Hero() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const goTo = (id) => scrollToSection(id, { navigate, pathname });
  const [shot, setShot] = useState({ active: 0, prev: null });

  const show = (i) => setShot((s) => (i === s.active ? s : { active: i, prev: s.active }));

  useEffect(() => {
    const t = setTimeout(
      () => setShot((s) => ({ active: (s.active + 1) % SCENES.length, prev: s.active })),
      SCENE_MS
    );
    return () => clearTimeout(t);
  }, [shot.active]);

  const scene = SCENES[shot.active];
  let wordIndex = 0;

  return (
    <section className="hero" aria-label="Traditional Telugu Brahmin catering">
      <div className="hero__scenes" aria-hidden="true">
        <div className="hero__scenes-inner" data-parallax="-0.12">
          {SCENES.map((s, i) => (
            <div
              key={s.title}
              className={`hero__scene hero__scene--${s.wipe} ${i === shot.active ? "is-active" : ""} ${i === shot.prev ? "is-prev" : ""} ${shot.prev === null && i === shot.active ? "is-first" : ""}`}
            >
              <img src={s.src} alt="" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} />
            </div>
          ))}
        </div>
      </div>

      <div className="hero__shade" aria-hidden="true" />

      {/* Depth layer */}
      <div className="hero__plates" aria-hidden="true">
        {PLATES.map((p) => (
          <div key={p.cls} className={`hero__plate ${p.cls}`} data-depth={p.depth}>
            <div className="hero__plate-float" data-parallax={(p.depth / -200).toFixed(2)}>
              <div className="hero__plate-photo" style={{ backgroundImage: `url(${p.src})`, backgroundPosition: p.pos }} />
              {p.label && <span>{p.label}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="wrap hero__inner" data-parallax="0.12">
        <div className="hero__panel">
          <span className="hero__badge">
            <LeafIcon /> {BUSINESS.tagline} · Since {BUSINESS.since}
          </span>

          <h1 className="hero__title" aria-label="Where every craving finds its feast.">
            {HEADLINE.map((line) => (
              <span key={line.join(" ")} className="hero__line" aria-hidden="true">
                {line.map((w) => {
                  const i = wordIndex++;
                  return (
                    <span key={w} className="hero__mask">
                      <span className="hero__word" style={{ "--i": i }}>
                        {w === "craving" ? <em>{w}</em> : w}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="hero__desc">
            Authentic Telugu Brahmin satvik cuisine, slow-cooked with devotion,
            served with love, and remembered long after the last bite.
          </p>

          <div className="hero__ctas">
            <button type="button" className="btn btn--gold btn--shine" onClick={() => navigate("/booking")}>
              Book Your Feast <ArrowRightIcon />
            </button>
            <button type="button" className="btn btn--outline" onClick={() => goTo("cravings")}>
              Watch the Feast <ArrowRightIcon />
            </button>
          </div>

          <dl className="hero__stats">
            <div>
              <dt><CountUp value="38+" delay={1600} /></dt>
              <dd>Years of service</dd>
            </div>
            <div>
              <dt><CountUp value="10k+" delay={1750} /></dt>
              <dd>Events catered</dd>
            </div>
            <div>
              <dt>
                <CountUp value="4.9" delay={1900} /> <StarIcon />
              </dt>
              <dd>Family rating</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Shot caption + progress */}
      <div className="hero__reel">
        <div className="hero__caption" key={shot.active} aria-live="polite">
          <span className="hero__count">
            {String(shot.active + 1).padStart(2, "0")} <i>/ {String(SCENES.length).padStart(2, "0")}</i>
          </span>
          <strong>{scene.title}</strong>
          <span>{scene.note}</span>
        </div>
        <div className="hero__dots">
          {SCENES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Show ${s.title}`}
              className={`hero__dot ${i === shot.active ? "is-active" : ""}`}
              style={{ "--dur": `${SCENE_MS}ms` }}
              onClick={() => show(i)}
            />
          ))}
        </div>
      </div>

      <button type="button" className="hero__scroll" onClick={() => goTo("cravings")} aria-label="Scroll to the feast">
        <span>Scroll</span>
        <i />
      </button>
    </section>
  );
}
