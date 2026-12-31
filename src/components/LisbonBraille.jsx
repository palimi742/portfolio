import { useEffect, useState } from "react";
import {
  LISBON_CROP,
  classifyLisbonPixels,
  encodeBraille,
  braillePaths,
} from "../services/braille-art.mjs";

const SOURCE = "/assets/lisbon-art-hands.webp";

function convertPhoto(image) {
  const { left, top, right, bottom, referenceWidth, referenceHeight } =
    LISBON_CROP;
  const width = 208;
  const height = 112;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;
  const scaleX = image.naturalWidth / referenceWidth;
  const scaleY = image.naturalHeight / referenceHeight;
  context.drawImage(
    image,
    left * scaleX,
    top * scaleY,
    (right - left) * scaleX,
    (bottom - top) * scaleY,
    0,
    0,
    width,
    height,
  );
  const pixels = context.getImageData(0, 0, width, height).data;
  return braillePaths(
    encodeBraille(classifyLisbonPixels(pixels, width, height), width, height),
  );
}

export default function LisbonBraille() {
  const [art, setArt] = useState(null);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.onload = () => {
      if (!active) return;
      try {
        setArt(convertPhoto(image));
      } catch {
        // A missing or unreadable local photograph leaves the original hero intact.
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
    <div className="braille-banner" data-reveal="art">
      <svg
        viewBox={`0 0 ${art.width} ${art.height}`}
        role="img"
        aria-label="Braille artwork of two sculpted hands with a red carnation, adapted from a Lisbon photograph"
      >
        <path className="braille-hands" d={art.monochrome} />
        <path className="braille-flower" d={art.flower} />
      </svg>
    </div>
  );
}
