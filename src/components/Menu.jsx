import React, { useEffect, useState } from "react";
import { getCachedData, setCachedData } from "../utils/cache.js";
import SectionHeading from "./ui/SectionHeading.jsx";
import { CheckIcon, StarIcon, ArrowRightIcon } from "./ui/Icons.jsx";
import "./Menu.css";

const API_BASE = "https://skc-backend-1ax0.onrender.com/api/menu";

/* Menu tabs, footer text and CTA label */
const MENUS = {
  standard: {
    label: "Standard",
    footer:
      "Served with complementary Welcome Drinks, Soups, Rotis, Flavor Rice, Dal, Sambar/Rasam, Pickles, and Dessert.",
  },
  traditional: {
    label: "Traditional",
    footer:
      "Served with complementary Hot Items (Bajji/Wada), Vegetable Curries, Sambar/Rasam, Pickles, Chutneys, Powders, White Rice, Curd & Ghee, and Ice Cream.",
  },
  economic: {
    label: "Economic",
    footer:
      "Served with complementary Sweets, Rotis, Flavor Rice, Vegetable Fry, Sambar/Rasam, Pickles, Chutneys, Powders, White Rice Staples, Ice Cream, and Pan.",
  },
};

/* Which categories show for each menu, in order */
const CATEGORY_ORDER = {
  standard: [
    "Sweets & Starters",
    "Snacks",
    "Breakfast",
    "South Indian Curry",
    "North Indian Dishes",
    "Saree",
  ],
  traditional: [
    "Flavored Rice",
    "Snacks",
    "Breakfast",
    "Sweets",
    "Dal & Fry Items",
    "Saree",
  ],
  economic: [
    "Dal & Hot Items",
    "Snacks",
    "Breakfast",
    "South Indian Curry",
    "North Indian Dishes",
    "Saree",
  ],
};

/* Same number of items on every card keeps the grid even */
const ITEMS_PER_CARD = 5;

const CheckMark = () => (
  <span className="skm-check">
    <CheckIcon />
  </span>
);

const Sparkle = () => <StarIcon className="skm-sparkle" />;

const MenuSkeleton = () => (
  <div className="skm-grid">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div key={i} className="skm-card skm-card--skeleton">
        <div className="skm-card__media shimmer" />
        <div className="skm-card__body">
          <div className="shimmer skm-line skm-line--title" />
          {[1, 2, 3, 4].map((j) => (
            <div key={j} className="shimmer skm-line" />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default function Menu() {
  const [activeMenu, setActiveMenu] = useState("standard");
  const [cached] = useState(() => getCachedData("menu"));
  const [menu, setMenu] = useState(cached || []);
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    const fetchMenu = async () => {
      if (cached) return;
      try {
        const res = await fetch(API_BASE);
        const data = await res.json();
        setMenu(data);
        setCachedData("menu", data);
      } catch (err) {
        console.error("Menu fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, [cached]);

  const openMenuPdf = async () => {
    try {
      const res = await fetch(`${API_BASE}/pdf/${activeMenu}`);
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
  const categories = CATEGORY_ORDER[activeMenu]
    .map((name) => menu.find((c) => c.name === name))
    .filter(Boolean);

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
        {loading ? (
          <MenuSkeleton />
        ) : categories.length === 0 ? (
          <p className="skm-empty">
            Our menu is being updated. Please check back shortly or contact us
            for the full menu.
          </p>
        ) : (
          <div key={activeMenu} className="skm-grid">
            {categories.map((category) => {
              const items = category.items || [];
              const shown = items.slice(0, ITEMS_PER_CARD);
              return (
                <article key={category._id} className="skm-card">
                  <div className="skm-card__media">
                    <img
                      src={category.image}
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
        <div className="skm-note">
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
          <button type="button" className="btn btn--primary skm-cta" onClick={openMenuPdf}>
            View Full {current.label} Menu <ArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
