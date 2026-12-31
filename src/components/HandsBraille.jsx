import { useEffect, useState } from "react";
import { useBrailleHover } from "../hooks/useBrailleHover.js";
import {
  ART_WIDTH,
  REVEAL_BATCHES,
  rasterizeHandsPixels,
  encodeBraille,
  braillePaths,
} from "../services/braille-art.mjs";

const SOURCE = "/assets/flower-hands.jpg";

function convertPhoto(image) {
  const width = ART_WIDTH;
  const top = image.naturalHeight * 0.11;
  const cropHeight = image.naturalHeight * 0.86;
  const height = Math.max(
    4,
    Math.round((width * cropHeight) / image.naturalWidth / 4) * 4,
  );
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.drawImage(
    image,
    0,
    top,
    image.naturalWidth,
    cropHeight,
    0,
    0,
    width,
    height,
  );
  const pixels = context.getImageData(0, 0, width, height).data;
  const { dots, strengths } = rasterizeHandsPixels(pixels, width, height);
  return braillePaths(
    encodeBraille(dots, width, height, strengths),
    REVEAL_BATCHES,
  );
}

export default function HandsBraille() {
  const [art, setArt] = useState(null);
  const { bannerRef, canvasRef } = useBrailleHover(art);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.onload = () => {
      if (!active) return;
      try {
        setArt(convertPhoto(image));
      } catch {
        // The original abstract hero remains visible if conversion fails.
      }
    };
    image.src = SOURCE;
    return () => {
      active = false;
      image.onload = null;
    };
  }, []);

  if (!art) return null;

  return (
    <div
      className="braille-banner"
      ref={bannerRef}
      data-reveal="art"
      data-assembly-pending={
        "IntersectionObserver" in window &&
        typeof Element.prototype.animate === "function"
          ? ""
          : undefined
      }
    >
      <svg
        viewBox={`0 0 ${art.width} ${art.height}`}
        role="img"
        aria-label="Braille artwork of two hands exchanging a red flower"
      >
        {art.batches.map(({ monochrome, flower }, index) => (
          <g key={index} data-braille-batch={index}>
            {monochrome && <path className="braille-hands" d={monochrome} />}
            {flower && <path className="braille-flower" d={flower} />}
          </g>
        ))}
      </svg>
      <canvas
        ref={canvasRef}
        className="braille-hover-canvas"
        aria-hidden="true"
      />
    </div>
  );
}
