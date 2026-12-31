import { useCallback, useEffect, useRef } from "react";
import {
  brailleRevealAnimation,
  revealAnimation,
} from "../services/reveal-animation.mjs";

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
        for (const part of animation) part.cancel();
      }
    }

    function animate(element, index, navigation = false) {
      observer.unobserve(element);
      pending.delete(element);
      if (
        preference.matches ||
        !page.contains(element) ||
        element.contains(document.activeElement) ||
        animations.has(element)
      )
        return;

      const batches = element.querySelectorAll("[data-braille-batch]");
      let animation;
      if (element.dataset.reveal === "art" && batches.length) {
        // Start the groups on the same frame, then remove the initial hide.
        // Backwards fill keeps each group hidden until its own delay.
        animation = [...batches].map((batch) => {
          const { keyframes, options } = brailleRevealAnimation(
            Number(batch.dataset.brailleBatch),
            navigation,
          );
          return batch.animate(keyframes, options);
        });
        element.removeAttribute("data-assembly-pending");
      } else {
        const { keyframes, options } = revealAnimation(
          element.dataset.reveal,
          index,
          navigation,
        );
        animation = [element.animate(keyframes, options)];
      }
      animations.set(element, animation);
      Promise.allSettled(animation.map((part) => part.finished)).then(() => {
        if (animations.get(element) === animation) animations.delete(element);
      });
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
          animate(target, index);
        }
      },
      { rootMargin: "0px 0px -30px 0px", threshold: 0.01 },
    );

    function enqueue(element) {
      if (preference.matches) {
        element.removeAttribute("data-assembly-pending");
        return;
      }
      if (animations.has(element) || pending.has(element)) return;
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
      for (const element of page.querySelectorAll("[data-assembly-pending]")) {
        element.removeAttribute("data-assembly-pending");
      }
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
      const elements = [...section.querySelectorAll(selector)];
      const visible = [];
      const headerBottom =
        document.querySelector(".site-header")?.getBoundingClientRect()
          .bottom ?? 0;

      // The navbar moves directly to the destination. Start its visible
      // entrance in the same task rather than waiting for scrollend.
      for (const element of elements) {
        observer.unobserve(element);
        pending.delete(element);
        cancel(element);
        const rect = element.getBoundingClientRect();
        if (rect.bottom > headerBottom && rect.top < window.innerHeight - 30) {
          visible.push({ element, rect });
        } else {
          enqueue(element);
        }
      }

      visible.sort(
        (a, b) => a.rect.top - b.rect.top || a.rect.left - b.rect.left,
      );
      visible.forEach(({ element }, index) => animate(element, index, true));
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
