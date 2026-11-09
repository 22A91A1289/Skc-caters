import React from "react";
import Hero from "./Hero";
import FoodMarquee from "./FoodMarquee";
import Menu from "./Menu";
import Reviews from "./Reviews";
import Heritage from "./Heritage";
import Contact from "./Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FoodMarquee />
      <Menu />
      <Reviews />
      <Heritage />
      <Contact />
    </>
  );
}
