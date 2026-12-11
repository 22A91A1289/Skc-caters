import { useEffect } from "react";
import Lenis from "lenis";

/*
 * Site-wide motion engine (one scroll loop for everything):
 *  - Lenis smooth, weighted scrolling (desktop / mouse only)
 *  - [data-parallax="0.2"]  element drifts at a different speed than the page
 *  - [data-depth="12"]      element follows the mouse by up to N px (hero plates)
 *  - [data-tilt]            card tilts in 3D toward the cursor, with a moving glare
 *  - --scroll-progress      0..1 on <html>, used by the progress line
 */

const reduceMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const scrollToTarget = (target, offset = 0) => {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.4 });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else target?.scrollIntoView?.({ behavior: "smooth", block: "start" });
};

export default function useCinema() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = reduceMotion();
    const finePointer = window.matchMedia?.("(pointer: fine)").matches;

    // ---------- Smooth scroll ----------
    let lenis = null;
    if (!reduced && finePointer) {
      root.style.scrollBehavior = "auto"; // Lenis does the smoothing
      lenis = new Lenis({ duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
      window.__lenis = lenis;
      const raf = (time) => {
        lenis?.raf(time);
        if (lenis) requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }

    // ---------- Scroll-linked parallax + progress ----------
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      root.style.setProperty("--scroll-progress", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
      if (reduced) return;
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0;
        const host = el.parentElement || el;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        // 0 when the host is centred in the viewport
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.setProperty("--py", `${offset.toFixed(1)}px`);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // ---------- Mouse depth + 3D tilt ----------
    let mouseFrame = 0;
    let last = null;
    const onPointer = (e) => {
      last = e;
      if (mouseFrame) return;
      mouseFrame = requestAnimationFrame(() => {
        mouseFrame = 0;
        const ev = last;
        const nx = ev.clientX / window.innerWidth - 0.5;
        const ny = ev.clientY / window.innerHeight - 0.5;
        document.querySelectorAll("[data-depth]").forEach((el) => {
          const d = parseFloat(el.dataset.depth) || 0;
          el.style.setProperty("--mx", `${(nx * d).toFixed(1)}px`);
          el.style.setProperty("--my", `${(ny * d).toFixed(1)}px`);
        });
        const card = ev.target.closest?.("[data-tilt]");
        if (card) {
          const r = card.getBoundingClientRect();
          const px = (ev.clientX - r.left) / r.width;
          const py = (ev.clientY - r.top) / r.height;
          card.style.setProperty("--rx", `${((0.5 - py) * 8).toFixed(2)}deg`);
          card.style.setProperty("--ry", `${((px - 0.5) * 10).toFixed(2)}deg`);
          card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
          card.classList.add("is-tilting");
        }
      });
    };
    const onLeave = (e) => {
      const card = e.target.closest?.("[data-tilt]");
      if (card && !card.contains(e.relatedTarget)) {
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    };
    if (!reduced && finePointer) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("pointerout", onLeave);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerout", onLeave);
      if (frame) cancelAnimationFrame(frame);
      if (mouseFrame) cancelAnimationFrame(mouseFrame);
      lenis?.destroy();
      lenis = null;
      window.__lenis = null;
      root.style.scrollBehavior = "";
    };
  }, []);
}
