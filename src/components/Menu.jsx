import React, { useState } from "react";
import { Link } from "react-router-dom";
import { optimizeImage } from "../utils/cache.js";
import useMenuData from "../utils/useMenuData.js";
import { MENUS, MENU_API, categoriesFor } from "../data/menus.js";
import SectionHeading from "./ui/SectionHeading.jsx";
import { CheckIcon, StarIcon, ArrowRightIcon } from "./ui/Icons.jsx";
import "./Menu.css";

/* Same number of items on every card keeps the grid even */
const ITEMS_PER_CARD = 5;

const CheckMark = () => (
  <span className="skm-check">
    <CheckIcon />
  </span>
);

const Sparkle = () => <StarIcon className="skm-sparkle" />;

export default function Menu() {
  const [activeMenu, setActiveMenu] = useState("standard");
  const menu = useMenuData();

  const openMenuPdf = async () => {
    try {
      const res = await fetch(`${MENU_API}/pdf/${activeMenu}`);
      const data = await res.json();
      if (data?.pdfUrl) {
        window.open(data.pdfUrl, "_blank", "noopener");
      } else {
        alert("Menu PDF not available");
      }
    } catch (err) {
      console.error("PDF download failed", err);
    }
  };

  const current = MENUS[activeMenu];
  const categories = categoriesFor(menu, activeMenu);

  return (
    <section id="menu" className="skm">
      <div className="skm-wrap">
        {/* Header */}
        <div className="skm-head">
          <SectionHeading
            eyebrow="Our Offerings"
            title="Our Curated Menu Offerings"
            lead="Choose from our carefully crafted menus, each designed to bring authentic Telugu Brahmin flavors to your celebration."
          />

          <div className="skm-tabs" role="tablist" aria-label="Menu type">
            {Object.entries(MENUS).map(([key, m]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeMenu === key}
                className={`skm-tab ${activeMenu === key ? "is-active" : ""}`}
                onClick={() => setActiveMenu(key)}
              >
                {m.label}
                <span className="skm-tab__suffix"> Menu</span>
              </button>
            ))}
          </div>
        </div>

        {/* Category cards */}
        {categories.length === 0 ? (
          <p className="skm-empty">
            Our menu is being updated. Please check back shortly or contact us
            for the full menu.
          </p>
        ) : (
          <div key={activeMenu} className="skm-grid">
            {categories.map((category, idx) => {
              const items = category.items || [];
              const shown = items.slice(0, ITEMS_PER_CARD);
              return (
                <article
                  key={category._id}
                  className="skm-card"
                  data-reveal="card"
                  data-tilt
                  data-reveal-delay={(idx % 3) * 0.14}
                >
                  <div className="skm-card__media">
                    <img
                      src={optimizeImage(category.image)}
                      alt={category.name}
                      loading="lazy"
                    />
                    <h3 className="skm-card__title">{category.name}</h3>
                  </div>

                  <div className="skm-card__body">
                    <ul className="skm-list">
                      {shown.map((item) => (
                        <li key={item._id} className="skm-list__item">
                          <CheckMark />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="skm-card__foot">
                      {items.length > 0 && (
                        <span className="skm-more">& many more</span>
                      )}
                      <button
                        type="button"
                        className="skm-link"
                        onClick={openMenuPdf}
                      >
                        View details
                        <ArrowRightIcon />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Complementary note + CTA */}
        <div className="skm-note" data-reveal>
          <ul className="skm-note__list">
            <li>
              <Sparkle />
              <span>{current.footer}</span>
            </li>
            <li>
              <Sparkle />
              <span>
                Best suited for Weddings, Receptions, and Grand Celebrations.
              </span>
            </li>
          </ul>
          <div className="skm-ctas">
            <Link to={`/booking?package=${activeMenu}`} className="btn btn--gold">
              Book the {current.label} Menu <ArrowRightIcon />
            </Link>
            <button type="button" className="btn btn--outline" onClick={openMenuPdf}>
              View Full Menu (PDF)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
