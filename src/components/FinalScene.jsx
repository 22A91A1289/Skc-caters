import React from "react";
import { Link } from "react-router-dom";
import feast from "../assets/hero-background.jpg";
import { BUSINESS } from "../data/site.js";
import { PhoneIcon, ArrowRightIcon } from "./ui/Icons.jsx";
import "./FinalScene.css";

/* Full-bleed parallax "closing shot" that leads into the contact form */
export default function FinalScene() {
  return (
    <section className="fs" aria-label="Plan your feast">
      <div className="fs__bg" data-parallax="-0.25" style={{ backgroundImage: `url(${feast})` }} aria-hidden="true" />
      <div className="fs__shade" aria-hidden="true" />
      <div className="wrap fs__inner" data-reveal="zoom">
        <span className="fs__kicker">One leaf · A hundred memories</span>
        <h2 className="fs__title">
          Your guests will forget the décor.
          <em> They'll never forget the food.</em>
        </h2>
        <div className="fs__ctas">
          <Link to="/booking" className="btn btn--gold btn--shine">
            Plan My Menu <ArrowRightIcon />
          </Link>
          <a href={BUSINESS.phones[0].href} className="btn btn--outline">
            <PhoneIcon /> {BUSINESS.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}
