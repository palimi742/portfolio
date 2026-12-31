// Unicode Braille encodes four rows of two dots in one byte.
const BRAILLE_BITS = [1, 8, 2, 16, 4, 32, 64, 128];
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export const LISBON_CROP = {
  left: 0,
  top: 52,
  right: 860,
  bottom: 478,
  referenceWidth: 1050,
  referenceHeight: 787.5,
};

const BLOOM = [
  [312, 98],
  [316, 89],
  [322, 82],
  [332, 74],
  [343, 76],
  [347, 68],
  [360, 71],
  [366, 66],
  [377, 71],
  [388, 70],
  [397, 76],
  [400, 85],
  [405, 96],
  [400, 107],
  [391, 110],
  [380, 116],
  [372, 120],
  [354, 118],
  [339, 122],
  [319, 121],
  [315, 111],
];

// Hand-traced silhouettes for the landscape photograph in public/assets.
// Coordinates correspond to a 1050px-wide view of that photograph.
const REGIONS = [
  // Left cuff, excluding the illuminated window below it.
  [
    [0, 353],
    [29, 344],
    [58, 334],
    [95, 317],
    [128, 296],
    [140, 342],
    [155, 368],
    [176, 390],
    [178, 413],
    [159, 442],
    [133, 459],
    [107, 474],
    [105, 447],
    [111, 421],
    [102, 397],
    [85, 385],
    [61, 382],
    [39, 387],
    [17, 401],
    [0, 417],
  ],
  // Left hand and fingers holding the carnation.
  [
    [132, 293],
    [177, 270],
    [219, 247],
    [254, 228],
    [290, 212],
    [323, 197],
    [346, 188],
    [356, 187],
    [376, 187],
    [387, 195],
    [385, 207],
    [374, 216],
    [385, 223],
    [390, 235],
    [390, 246],
    [379, 254],
    [383, 265],
    [381, 278],
    [368, 289],
    [370, 301],
    [361, 315],
    [344, 326],
    [321, 341],
    [304, 352],
    [288, 364],
    [273, 374],
    [240, 386],
    [202, 396],
    [178, 396],
    [166, 387],
    [151, 363],
    [140, 340],
    [134, 318],
  ],
  // Right hand and extended fingers.
  [
    [418, 199],
    [431, 192],
    [459, 186],
    [477, 185],
    [495, 187],
    [518, 188],
    [546, 189],
    [573, 195],
    [603, 205],
    [630, 220],
    [654, 234],
    [683, 247],
    [695, 261],
    [701, 287],
    [704, 313],
    [711, 335],
    [730, 341],
    [752, 340],
    [777, 340],
    [783, 331],
    [780, 286],
    [797, 280],
    [813, 279],
    [820, 297],
    [819, 320],
    [814, 348],
    [807, 378],
    [798, 397],
    [775, 405],
    [758, 408],
    [733, 401],
    [699, 390],
    [676, 380],
    [645, 367],
    [621, 376],
    [596, 381],
    [571, 379],
    [544, 371],
    [521, 360],
    [495, 356],
    [474, 354],
    [467, 346],
    [467, 331],
    [477, 316],
    [466, 307],
    [461, 294],
    [464, 278],
    [479, 270],
    [465, 260],
    [457, 247],
    [461, 234],
    [480, 230],
    [453, 218],
    [435, 216],
    [424, 213],
  ],
  // Dark right cuff.
  [
    [819, 280],
    [829, 283],
    [837, 302],
    [841, 331],
    [843, 358],
    [850, 387],
    [851, 414],
    [855, 440],
    [832, 441],
    [814, 429],
    [797, 410],
    [806, 391],
    [814, 358],
  ],
  // Upper bloom and leaf, and the exposed upper and lower stem.
  BLOOM,
  [
    [347, 115],
    [375, 115],
    [375, 128],
    [366, 152],
    [360, 165],
    [354, 190],
    [343, 191],
    [349, 161],
    [349, 141],
  ],
  [
    [303, 342],
    [311, 344],
    [300, 376],
    [290, 405],
    [278, 438],
    [264, 466],
    [255, 466],
    [268, 431],
    [282, 398],
    [294, 361],
  ],
];

function containsPoint(polygon, x, y) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

export function classifyLisbonPixels(rgba, width, height) {
  if (rgba.length !== width * height * 4) {
    throw new RangeError("Expected RGBA pixels matching the sample dimensions");
  }
  const { left, top, right, bottom } = LISBON_CROP;
  const dots = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const px = left + ((x + 0.5) / width) * (right - left);
      const py = top + ((y + 0.5) / height) * (bottom - top);
      const region = REGIONS.findIndex((polygon) =>
        containsPoint(polygon, px, py),
      );
      if (region < 0) continue;
      const i = y * width + x;
      const [r, g, b, a] = rgba.subarray(i * 4, i * 4 + 4);
      if (a < 100) continue;
      const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      const flower = containsPoint(BLOOM, px, py);
      const density = flower
        ? r > g * 1.08 && r > b * 1.02
          ? clamp(0.38 + (r - Math.max(g, b)) / 100 + r / 300)
          : 0
        : Math.max(
            region >= 5 ? 0.78 : 0,
            clamp((luminance - 0.1) / 0.77) ** 0.85,
          );
      if (density > (BAYER[y % 4][x % 4] + 0.5) / 16) {
        dots[i] = flower ? 2 : 1;
      }
    }
  }
  return dots;
}

export function encodeBraille(dots, width, height) {
  if (width % 2 || height % 4 || dots.length !== width * height) {
    throw new RangeError("Braille requires complete two-by-four dot cells");
  }
  const rows = [];
  for (let y = 0; y < height; y += 4) {
    const row = [];
    for (let x = 0; x < width; x += 2) {
      let monochrome = 0;
      let flower = 0;
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          const kind = dots[(y + dy) * width + x + dx];
          const bit = BRAILLE_BITS[dy * 2 + dx];
          if (kind === 1) monochrome |= bit;
          if (kind === 2) flower |= bit;
        }
      }
      row.push({
        monochrome,
        flower,
        glyph: String.fromCodePoint(0x2800 + (monochrome | flower)),
      });
    }
    rows.push(row);
  }
  return rows;
}

function circlePath(x, y, r) {
  return `M${(x - r).toFixed(2)} ${y.toFixed(2)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;
}

// Draw actual Braille cells without depending on a browser's Braille font.
// The extra spaces between cells retain the characteristic grouped-dot texture.
export function braillePaths(rows) {
  const cellWidth = 2.55;
  const cellHeight = 4.65;
  const radius = 0.39;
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
