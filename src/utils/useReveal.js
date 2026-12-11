import { useEffect } from "react";

/*
 * Fades in every [data-reveal] element as it scrolls into view.
 * Optional data-reveal-delay="0.2" (seconds) staggers siblings.
 * Once revealed, the attribute is removed so the element's own
 * hover transitions take over again.
 */
export default function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) return undefined;
    root.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          el.classList.add("is-in");
          const delay = parseFloat(el.dataset.revealDelay || "0") * 1000;
          setTimeout(() => {
            el.removeAttribute("data-reveal");
            el.classList.remove("is-in");
          }, 1700 + delay);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    const watch = (scope) => {
      scope.querySelectorAll?.("[data-reveal]:not(.is-in)").forEach((el) => {
        if (el.dataset.revealDelay) el.style.setProperty("--reveal-delay", `${el.dataset.revealDelay}s`);
        io.observe(el);
      });
    };

    watch(document);

    // Pick up content that renders later (menu after fetch, route changes)
    const mo = new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach((n) => {
        if (n.nodeType !== 1) return;
        if (n.matches?.("[data-reveal]")) watch(n.parentNode);
        else watch(n);
      }));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("js-reveal");
    };
  }, []);
}
