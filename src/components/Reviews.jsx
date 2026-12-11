import React, { useEffect, useRef, useState } from "react";
import maleAvatar from "../assets/male.jpg";
import femaleAvatar from "../assets/female.jpg";
import { readCache, setCachedData } from "../utils/cache.js";
import reviewsSnapshot from "../data/reviewsSnapshot.json";
import SectionHeading from "./ui/SectionHeading.jsx";
import { StarIcon, QuoteIcon } from "./ui/Icons.jsx";
import "./Reviews.css";

/* Fixed display order — only these reviews are shown, in this order */
const REVIEW_ORDER = [
  "Lakshmi Devi",
  "Rama Krishna Murthy",
  "Saraswati Sharma",
  "Venkata Subramanyam",
  "Padmavathi Devi",
  "Srinivasa Rao",
];

const Stars = () => (
  <div className="rv-stars" aria-label="5 star rating">
    {Array.from({ length: 5 }).map((_, i) => (
      <StarIcon key={i} />
    ))}
  </div>
);

const formatReviews = (data) =>
  data
    .filter((r) => r.approved === true && REVIEW_ORDER.includes(r.name))
    .sort((a, b) => REVIEW_ORDER.indexOf(a.name) - REVIEW_ORDER.indexOf(b.name))
    .map((r) => ({
      name: r.name,
      role: r.role,
      quote: r.quote,
      date: r.eventDate,
      avatar: r.gender === "female" ? femaleAvatar : maleAvatar,
    }));

export default function Reviews() {
  // Show reviews instantly, refresh from the server in the background
  const [testimonials, setTestimonials] = useState(
    () => readCache("reviews") || formatReviews(reviewsSnapshot)
  );
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("https://skc-backend-1ax0.onrender.com/api/reviews", { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        const formatted = formatReviews(data);
        if (formatted.length === 0) return;
        setTestimonials(formatted);
        setCachedData("reviews", formatted);
      })
      .catch((err) => {
        if (err?.name !== "AbortError") console.error("Reviews refresh failed", err);
      });
    return () => ctrl.abort();
  }, []);

  /* Mobile carousel: keep the dots in sync with the swiped card */
  const onTrackScroll = () => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 16;
    setActive(Math.round(el.scrollLeft / step));
  };

  const goToSlide = (i) => {
    const el = trackRef.current;
    const card = el?.children[i];
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="rv">
      <div className="wrap">
        <SectionHeading
          eyebrow="What Families Say"
          title="Heartfelt Testimonials"
          lead="Words of appreciation from families who experienced our authentic food."
        />

        {testimonials.length > 0 ? (
          <>
            <div className="rv-track" data-reveal ref={trackRef} onScroll={onTrackScroll}>
              {testimonials.map((t, idx) => (
                <article key={t.name + idx} className="rv-card">
                  <QuoteIcon className="rv-card__mark" />
                  <Stars />
                  <p className="rv-card__quote">{t.quote}</p>
                  <footer className="rv-card__by">
                    <img src={t.avatar} alt="" loading="lazy" />
                    <div>
                      <strong>{t.name}</strong>
                      <span>
                        {t.role}
                        {t.date ? ` · ${t.date}` : ""}
                      </span>
                    </div>
                  </footer>
                </article>
              ))}
            </div>

            <div className="rv-dots" role="tablist" aria-label="Choose review">
              {testimonials.map((t, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active === idx}
                  aria-label={`Review by ${t.name}`}
                  className={`rv-dot ${active === idx ? "is-active" : ""}`}
                  onClick={() => goToSlide(idx)}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="rv-empty">Reviews will appear here soon.</p>
        )}

        <div className="rv-rating">
          <span className="rv-rating__score">
            4.9<small>/5</small>
          </span>
          <span className="rv-rating__text">
            <Stars />
            Average rating · based on 500+ reviews
          </span>
        </div>
      </div>
    </section>
  );
}
