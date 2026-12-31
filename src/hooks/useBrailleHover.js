import { useEffect, useRef } from "react";
import { hoverOffset } from "../services/braille-hover.mjs";

export function useBrailleHover(art) {
  const bannerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const banner = bannerRef.current;
    const canvas = canvasRef.current;
    const svg = banner?.querySelector("svg");
    const context = canvas?.getContext("2d");
    if (!art || !banner || !svg || !context) return;

    const preference = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const batches = [...svg.querySelectorAll("[data-braille-batch]")];
    const layers = [
      {
        points: [],
        path: svg.querySelector(".braille-hands"),
        opacity: 0.91,
      },
      {
        points: [],
        path: svg.querySelector(".braille-flower"),
        opacity: 1,
      },
    ];

    art.points.forEach((point, index) => {
      layers[point.kind === "flower" ? 1 : 0].points.push({
        ...point,
        index,
      });
    });

    const offsets = new Float32Array(art.points.length * 2);
    let pointer = null;
    let frame = 0;
    let lastTime = 0;
    let active = false;

    function hideCanvas() {
      banner.removeAttribute("data-hover-active");
      active = false;
      offsets.fill(0);
      lastTime = 0;
    }

    function reset() {
      pointer = null;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      hideCanvas();
    }

    function schedule() {
      if (!frame && preference.matches) {
        frame = window.requestAnimationFrame(draw);
      }
    }

    function entranceRunning() {
      return (
        banner.hasAttribute("data-assembly-pending") ||
        batches.some((batch) =>
          batch
            .getAnimations?.()
            .some(
              (animation) =>
                animation.pending || animation.playState === "running",
            ),
        )
      );
    }

    function draw(time) {
      frame = 0;
      if (!preference.matches) {
        reset();
        return;
      }

      // Let the existing SVG entrance finish before switching to the canvas.
      if (entranceRunning()) {
        if (active) hideCanvas();
        if (pointer) schedule();
        return;
      }
      if (!pointer && !active) return;

      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        reset();
        return;
      }

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(rect.width * ratio);
      const height = Math.round(rect.height * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const target = pointer
        ? {
            x: ((pointer.x - rect.left) / rect.width) * art.width,
            y: ((pointer.y - rect.top) / rect.height) * art.height,
          }
        : null;
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
      const ease = 1 - Math.exp(-elapsed / 55);
      lastTime = time;
      let unsettled = false;
      context.setTransform(width / art.width, 0, 0, height / art.height, 0, 0);
      context.clearRect(0, 0, art.width, art.height);

      for (const layer of layers) {
        if (!layer.path) continue;
        context.beginPath();
        context.fillStyle = window.getComputedStyle(layer.path).fill;
        context.globalAlpha = layer.opacity;
        for (const point of layer.points) {
          const index = point.index * 2;
          const [dx, dy] = hoverOffset(point.x, point.y, target);
          const nextX = offsets[index] + (dx - offsets[index]) * ease;
          const nextY = offsets[index + 1] + (dy - offsets[index + 1]) * ease;
          offsets[index] = nextX;
          offsets[index + 1] = nextY;

          if (Math.abs(dx - nextX) + Math.abs(dy - nextY) > 0.025)
            unsettled = true;

          const x = point.x + nextX;
          const y = point.y + nextY;
          context.moveTo(x + point.radius, y);
          context.arc(x, y, point.radius, 0, Math.PI * 2);
        }
        context.fill();
      }
      context.globalAlpha = 1;

      if (!pointer && !unsettled) {
        hideCanvas();
        return;
      }

      banner.setAttribute("data-hover-active", "");
      active = true;
      if (unsettled) schedule();
    }

    function move(event) {
      if (!preference.matches || event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function leave() {
      pointer = null;
      if (active) schedule();
    }

    function refresh() {
      if (active || pointer) schedule();
    }

    const resizeObserver =
      "ResizeObserver" in window ? new ResizeObserver(refresh) : null;
    resizeObserver?.observe(svg);
    const themeObserver = new MutationObserver(refresh);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    banner.addEventListener("pointerenter", move);
    banner.addEventListener("pointermove", move, { passive: true });
    banner.addEventListener("pointerleave", leave);
    banner.addEventListener("pointercancel", leave);
    preference.addEventListener("change", reset);
    window.addEventListener("blur", reset);

    return () => {
      reset();
      resizeObserver?.disconnect();
      themeObserver.disconnect();
      banner.removeEventListener("pointerenter", move);
      banner.removeEventListener("pointermove", move);
      banner.removeEventListener("pointerleave", leave);
      banner.removeEventListener("pointercancel", leave);
      preference.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
    };
  }, [art]);

  return { bannerRef, canvasRef };
}
