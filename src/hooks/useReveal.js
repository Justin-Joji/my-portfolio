import { useEffect, useRef } from "react";

/**
 * Attaches an IntersectionObserver to every element with the given
 * selector inside the returned ref's container, adding an "in-view"
 * class the first time each element scrolls into the viewport.
 */
export function useReveal(selector = ".reveal") {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const els = container.querySelectorAll(selector);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector]);

  return containerRef;
}
