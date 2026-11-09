import React from "react";
import breakfast from "../assets/Breakfast.jpg";
import sweets from "../assets/Sweets.jpg";
import snacks from "../assets/Snacks.jpg";
import rice from "../assets/Flavouredrice.jpg";
import southCurry from "../assets/Southindiancurries.jpg";
import northDishes from "../assets/NorthIndiandishes.jpg";
import starters from "../assets/Sweets&Staters.jpg";
import dalHot from "../assets/Dal&hotitems.jpg";
import dalDry from "../assets/Dal&dryitems.jpg";
import saare from "../assets/Saree.jpg";
import "./FoodMarquee.css";

const DISHES = [
  { src: breakfast, name: "Breakfast" },
  { src: sweets, name: "Sweets" },
  { src: southCurry, name: "South Indian Curries" },
  { src: rice, name: "Flavoured Rice" },
  { src: snacks, name: "Snacks" },
  { src: northDishes, name: "North Indian Dishes" },
  { src: starters, name: "Sweets & Starters" },
  { src: dalHot, name: "Dal & Hot Items" },
  { src: dalDry, name: "Dal & Fry Items" },
  { src: saare, name: "Saare Sweets" },
];

export default function FoodMarquee() {
  return (
    <section className="fm" aria-label="Dishes from our kitchen">
      <p className="fm__label">
        <span>From Our Kitchen</span>
      </p>
      <div className="fm__viewport">
        <ul className="fm__track">
          {/* List is rendered twice for a seamless loop; the copy is hidden from screen readers */}
          {[...DISHES, ...DISHES].map((d, i) => (
            <li key={i} className="fm__item" aria-hidden={i >= DISHES.length}>
              <span className="fm__plate">
                <img src={d.src} alt={i < DISHES.length ? d.name : ""} loading="lazy" />
              </span>
              <span className="fm__name">{d.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
