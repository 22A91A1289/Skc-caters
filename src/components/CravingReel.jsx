import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import breakfast from "../assets/Breakfast.jpg";
import curries from "../assets/Southindiancurries.jpg";
import north from "../assets/NorthIndiandishes.jpg";
import snacks from "../assets/Snacks.jpg";
import sweets from "../assets/Saree.jpg";
import { ArrowRightIcon } from "./ui/Icons.jsx";
import "./CravingReel.css";

/* Each scene is one "shot" of the reel; scrolling moves between them */
const SCENES = [
  {
    src: breakfast,
    chapter: "Morning Tiffins",
    line: ["The morning begins", "with a sizzle."],
    text: "Paper-thin dosas, pillowy idlis and crisp vadas, with filter coffee poured the old way.",
  },
  {
    src: curries,
    chapter: "South Indian Curries",
    line: ["Slow-simmered till", "the spices sing."],
    text: "Gutti vankaya, tangy curries and dal tempered with curry leaves and dried red chillies.",
  },
  {
    src: north,
    chapter: "North Indian Classics",
    line: ["Rich gravies. Soft naan.", "Pure comfort."],
    text: "Paneer butter masala, malai kofta and chole: creamy, aromatic and 100% satvik.",
  },
  {
    src: snacks,
    chapter: "Snacks",
    line: ["A crunch you can hear", "across the hall."],
    text: "Janthikalu, murukulu and kaara boondi, fried golden in fresh oil.",
  },
  {
    src: sweets,
    chapter: "Festive Sweets",
    line: ["Ghee-kissed. Cardamom-dusted.", "Unforgettable."],
    text: "Ariselu, laddus and kajjikayalu: the sweets that turn a meal into a memory.",
    cta: true,
  },
];

const ROMAN = ["I", "II", "III", "IV", "V"];

export default function CravingReel() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const stage = el.querySelector(".cr__stage");
      const travel = rect.height - (stage?.offsetHeight || window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, travel)));
      el.style.setProperty("--progress", progress.toFixed(4));
      const pos = progress * SCENES.length;
      const idx = Math.min(SCENES.length - 1, Math.floor(pos));
      setActive(idx);
      // Each shot gets its own 0..1 progress so the photo moves with the scroll
      el.querySelectorAll(".cr__shot").forEach((shot, i) => {
        const t = Math.min(1, Math.max(0, pos - i));
        shot.style.setProperty("--t", t.toFixed(4));
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="cravings"
      ref={sectionRef}
      className="cr"
      style={{ "--scenes": SCENES.length }}
      aria-label="A taste of our kitchen"
    >
      <div className="cr__stage">
        {SCENES.map((s, i) => (
          <div
            key={s.chapter}
            className={`cr__shot ${i === active ? "is-active" : ""} ${i < active ? "is-past" : ""}`}
            aria-hidden={i !== active}
          >
            <img src={s.src} alt="" loading="lazy" className="cr__img" />
          </div>
        ))}

        <div className="cr__shade" aria-hidden="true" />

        <div className="wrap cr__copy-wrap">
          {SCENES.map((s, i) => (
            <div
              key={s.chapter}
              className={`cr__copy ${i === active ? "is-active" : ""}`}
              aria-hidden={i !== active}
            >
              <span className="cr__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="cr__chapter">
                <b>Chapter {ROMAN[i]}</b> {s.chapter}
              </span>
              <h2 className="cr__line">
                {s.line.map((l, j) => (
                  <span key={l} className="cr__line-row" style={{ "--j": j }}>
                    <span>{l}</span>
                  </span>
                ))}
              </h2>
              <p className="cr__text">{s.text}</p>
              {s.cta && (
                <button
                  type="button"
                  className="btn btn--gold btn--shine cr__cta"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => navigate("/booking")}
                >
                  Bring this to your celebration <ArrowRightIcon />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Chapter rail */}
        <ol className="cr__rail" aria-hidden="true">
          {SCENES.map((s, i) => (
            <li key={s.chapter} className={i === active ? "is-active" : ""}>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ol>

        <div className="cr__progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
