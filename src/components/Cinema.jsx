import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import skcLogo from "../assets/skc-logo.png";
import "./Cinema.css";

const INTRO_MS = 2600;

/* Opening title card: plays once per visit, on the home page only */
export function IntroCurtain() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(() => {
    if (pathname !== "/") return false;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
    try {
      return !sessionStorage.getItem("skc-intro");
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (!show) {
      // Finished or skipped: give scrolling back (the delay var stays so nothing restarts)
      root.classList.remove("intro-playing");
      window.__lenis?.start();
      return undefined;
    }
    // Hero entrance animations wait for the curtain
    root.style.setProperty("--intro-delay", `${INTRO_MS / 1000 - 0.5}s`);
    root.classList.add("intro-playing");
    window.__lenis?.stop();
    try {
      sessionStorage.setItem("skc-intro", "1");
    } catch {
      /* private mode: intro just plays again next time */
    }
    const t = setTimeout(() => {
      setShow(false);
      root.classList.remove("intro-playing");
      window.__lenis?.start();
    }, INTRO_MS + 900);
    return () => clearTimeout(t);
  }, [show]);

  if (!show) return null;

  return (
    <div className="intro" aria-hidden="true" onClick={() => setShow(false)}>
      <div className="intro__panel intro__panel--top" />
      <div className="intro__panel intro__panel--bottom" />
      <div className="intro__content">
        <img src={skcLogo} alt="" className="intro__logo" />
        <span className="intro__line" />
        <p className="intro__name">Srivatsasa &amp; Koundinya</p>
        <p className="intro__tag">Pure Vegetarian · Since 1989</p>
      </div>
    </div>
  );
}

/* Gold curtain that sweeps away whenever the page (route) changes */
export function RouteCurtain() {
  const { pathname } = useLocation();
  const [state, setState] = useState({ path: pathname, run: 0 });

  // Path changed since last render: play the curtain once (set during render, React's pattern for derived state)
  if (state.path !== pathname) {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setState({ path: pathname, run: reduced ? state.run : state.run + 1 });
  }

  const run = state.run;
  if (!run) return null;
  return (
    <div key={run} className="route-curtain" aria-hidden="true">
      <img src={skcLogo} alt="" />
    </div>
  );
}

/* Thin gold line at the top that fills as you scroll */
export function ScrollProgress() {
  return <div className="scroll-progress" aria-hidden="true" />;
}
