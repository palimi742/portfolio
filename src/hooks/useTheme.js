import { useRef, useState } from "react";
import { flushSync } from "react-dom";

const storageKey = "portfolio-theme";

export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light",
  );
  const transitioning = useRef(false);

  function applyTheme(next) {
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#151515" : "#faf9f6");
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // The theme still works when storage is unavailable.
    }
    flushSync(() => setTheme(next));
  }

  async function toggleTheme(event) {
    if (transitioning.current) return;
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const bounds = (
      event.currentTarget.querySelector(".theme-icon") ?? event.currentTarget
    ).getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!document.startViewTransition || reduced) {
      applyTheme(next);
      return;
    }

    transitioning.current = true;
    root.classList.add("theme-reveal");
    try {
      const transition = document.startViewTransition(() => applyTheme(next));
      await transition.ready;
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius + 2}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 720,
          easing: "cubic-bezier(.22, .75, .25, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
      await transition.finished;
    } catch {
      applyTheme(next);
    } finally {
      root.classList.remove("theme-reveal");
      transitioning.current = false;
    }
  }

  return { theme, toggleTheme };
}
