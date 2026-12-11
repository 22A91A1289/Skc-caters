import React, { useEffect, useRef, useState } from "react";

/*
 * Counts a stat up from 0 when it scrolls into view.
 * value like "38+", "10k+", "4.9", "100%" — the number animates, the rest stays.
 */
export default function CountUp({ value, duration = 1600, delay = 0 }) {
  const match = String(value).match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;

  const ref = useRef(null);
  const [shown, setShown] = useState(() =>
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? target : 0
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || shown === target) return undefined;
    let raf = 0;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(() => {
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 4);
            setShown(target * eased);
            if (t < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }, delay);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} className="count-up" aria-label={value}>
      <span aria-hidden="true">
        {shown.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
}
