import { useCallback, useEffect, useRef } from "react";
import { revealAnimation } from "../services/reveal-animation.mjs";

const selector = "[data-reveal]";

export function usePageReveal() {
  const pageRef = useRef(null);
  const replay = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (
      !page ||
      !("IntersectionObserver" in window) ||
      !Element.prototype.animate
    )
      return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const known = new WeakSet();
    const pending = new Set();
    const animations = new Map();

    function cancel(element) {
      const animation = animations.get(element);
      if (animation) {
        animations.delete(element);
        animation.cancel();
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting && pending.has(entry.target))
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          );

        for (const [index, { target }] of visible.entries()) {
          observer.unobserve(target);
          pending.delete(target);
          if (
            preference.matches ||
            !page.contains(target) ||
            target.contains(document.activeElement) ||
            animations.has(target)
          )
            continue;

          const { keyframes, options } = revealAnimation(
            target.dataset.reveal,
            index,
          );
          const animation = target.animate(keyframes, options);
          animations.set(target, animation);
          animation.onfinish = animation.oncancel = () => {
            if (animations.get(target) === animation) animations.delete(target);
          };
        }
      },
      { rootMargin: "0px 0px -30px 0px", threshold: 0.01 },
    );

    function enqueue(element) {
      if (preference.matches || animations.has(element) || pending.has(element))
        return;
      pending.add(element);
      observer.observe(element);
    }

    function observeNewElements() {
      for (const element of page.querySelectorAll(selector)) {
        if (known.has(element)) continue;
        known.add(element);
        enqueue(element);
      }

      // Responsive card layouts and the async GitHub graph can replace nodes.
      for (const element of pending) {
        if (!page.contains(element)) {
          observer.unobserve(element);
          pending.delete(element);
        }
      }
      for (const element of animations.keys()) {
        if (!page.contains(element)) cancel(element);
      }
    }

    function handlePreference() {
      if (!preference.matches) return;
      observer.disconnect();
      pending.clear();
      for (const element of animations.keys()) cancel(element);
    }

    function handleFocus(event) {
      // A keyboard-focused control should never be hidden by an entrance effect.
      for (const element of animations.keys()) {
        if (element.contains(event.target)) cancel(element);
      }
    }

    observeNewElements();
    const mutations = new MutationObserver(observeNewElements);
    mutations.observe(page, { childList: true, subtree: true });

    replay.current = (id) => {
      if (preference.matches) return;
      const section = document.getElementById(id);
      if (!section || !page.contains(section)) return;
      for (const element of section.querySelectorAll(selector))
        enqueue(element);
    };

    preference.addEventListener("change", handlePreference);
    page.addEventListener("focusin", handleFocus);

    return () => {
      replay.current = null;
      mutations.disconnect();
      observer.disconnect();
      pending.clear();
      for (const element of animations.keys()) cancel(element);
      preference.removeEventListener("change", handlePreference);
      page.removeEventListener("focusin", handleFocus);
    };
  }, []);

  const revealSection = useCallback((id) => replay.current?.(id), []);
  return { pageRef, revealSection };
}
