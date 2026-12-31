// Unicode Braille encodes four rows of two dots in one byte.
const BRAILLE_BITS = [1, 8, 2, 16, 4, 32, 64, 128];

export const ART_WIDTH = 288;

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

// A dark studio background disappears, while the actual photographic tones
// set the dot sizes. Crimson petals are retained separately for both themes.
export function rasterizeHandsPixels(rgba, width, height) {
  if (rgba.length !== width * height * 4) {
    throw new RangeError("Expected RGBA pixels matching the sample dimensions");
  }

  const dots = new Uint8Array(width * height);
  const strengths = new Float32Array(width * height);
  for (let i = 0; i < dots.length; i++) {
    const [r, g, b, a] = rgba.subarray(i * 4, i * 4 + 4);
    if (a < 20) continue;

    const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    const red = r > 45 && r - g > 22 && r - b > 15 && r > g * 1.35;
    const tone = red
      ? clamp((r - 23) / 175) ** 0.82
      : clamp((luma - 0.055) / 0.82) ** 0.85;
    const x = i % width;
    const edge = Math.min(
      1,
      x / (width * 0.065),
      (width - 1 - x) / (width * 0.065),
    );
    const strength = tone * (a / 255) * edge;
    if (strength < 0.075) continue;

    dots[i] = red ? 2 : 1;
    strengths[i] = strength;
  }
  return { dots, strengths };
}

export function encodeBraille(dots, width, height, strengths) {
  if (
    width % 2 ||
    height % 4 ||
    dots.length !== width * height ||
    (strengths && strengths.length !== dots.length)
  ) {
    throw new RangeError("Braille requires complete two-by-four dot cells");
  }
  const rows = [];
  for (let y = 0; y < height; y += 4) {
    const row = [];
    for (let x = 0; x < width; x += 2) {
      let monochrome = 0;
      let flower = 0;
      const tones = [];
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          const index = (y + dy) * width + x + dx;
          const kind = dots[index];
          tones.push(strengths?.[index] ?? 1);
          const bit = BRAILLE_BITS[dy * 2 + dx];
          if (kind === 1) monochrome |= bit;
          if (kind === 2) flower |= bit;
        }
      }
      row.push({
        monochrome,
        flower,
        tones,
        glyph: String.fromCodePoint(0x2800 + (monochrome | flower)),
      });
    }
    rows.push(row);
  }
  return rows;
}

function circlePath(x, y, r) {
  return `M${(x - r).toFixed(2)} ${y.toFixed(2)}a${r} ${r} 0 1 0 ${(r * 2).toFixed(2)} 0a${r} ${r} 0 1 0 ${(-r * 2).toFixed(2)} 0z`;
}

// Draw actual Braille cells without depending on a browser's Braille font.
// The extra spaces between cells retain the characteristic grouped-dot texture.
export function braillePaths(rows) {
  const cellWidth = 2.22;
  const cellHeight = 4.22;
  const paths = { monochrome: [], flower: [] };
  for (const [rowIndex, row] of rows.entries()) {
    for (const [columnIndex, cell] of row.entries()) {
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          const bit = BRAILLE_BITS[dy * 2 + dx];
          const kind =
            cell.flower & bit
              ? "flower"
              : cell.monochrome & bit
                ? "monochrome"
                : null;
          if (kind) {
            const x = columnIndex * cellWidth + dx + 0.65;
            const y = rowIndex * cellHeight + dy + 0.65;
            const strength = clamp(cell.tones?.[dy * 2 + dx] ?? 1);
            const radius = Number((0.09 + 0.365 * strength ** 0.85).toFixed(2));
            paths[kind].push(circlePath(x, y, radius));
          }
        }
      }
    }
  }
  return {
    width: (rows[0]?.length ?? 0) * cellWidth,
    height: rows.length * cellHeight,
    monochrome: paths.monochrome.join(""),
    flower: paths.flower.join(""),
  };
}
