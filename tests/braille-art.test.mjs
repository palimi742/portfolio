import test from "node:test";
import assert from "node:assert/strict";
import {
  encodeBraille,
  braillePaths,
  rasterizeHandsPixels,
} from "../src/services/braille-art.mjs";

test("encodes the standard Unicode Braille dot positions", () => {
  const positions = [1, 8, 2, 16, 4, 32, 64, 128];
  for (let i = 0; i < positions.length; i++) {
    const dots = new Uint8Array(8);
    dots[i] = 1;
    const cell = encodeBraille(dots, 2, 4)[0][0];
    assert.equal(cell.glyph.codePointAt(0), 0x2800 + positions[i]);
  }
});

test("preserves flower color in a shared Braille cell", () => {
  const dots = new Uint8Array([1, 2, 0, 0, 0, 0, 0, 0]);
  const rows = encodeBraille(dots, 2, 4);
  assert.equal(rows[0][0].monochrome, 1);
  assert.equal(rows[0][0].flower, 8);
  assert.equal(rows[0][0].glyph, "⠉");
  const result = braillePaths(rows);
  assert.ok(result.monochrome.startsWith("M"));
  assert.ok(result.flower.startsWith("M"));
});

test("rejects invalid sample and incomplete Braille cell dimensions", () => {
  assert.throws(() => encodeBraille(new Uint8Array(3), 1, 3), RangeError);
  assert.throws(
    () => rasterizeHandsPixels(new Uint8Array(3), 2, 4),
    RangeError,
  );
});

test("the studio background is transparent and bright grayscale is visible", () => {
  const width = 8;
  const height = 4;
  const rgba = new Uint8ClampedArray(width * height * 4);
  rgba.set([0, 0, 0, 255], 1 * 4);
  rgba.set([210, 210, 210, 255], 2 * 4);
  const { dots, strengths } = rasterizeHandsPixels(rgba, width, height);
  assert.equal(dots[1], 0);
  assert.equal(dots[2], 1);
  assert.ok(strengths[2] > 0.8);
});

test("red petals use a separate channel and grayscale hands stay neutral", () => {
  const width = 8;
  const height = 4;
  const rgba = new Uint8ClampedArray(width * height * 4);
  rgba.set([150, 30, 45, 255], 2 * 4);
  rgba.set([150, 150, 150, 255], 3 * 4);
  const { dots } = rasterizeHandsPixels(rgba, width, height);
  assert.equal(dots[2], 2);
  assert.equal(dots[3], 1);
  assert.equal(dots[0], 0);
});

test("tone-aware Braille uses variable dot radii without changing glyph positions", () => {
  const dots = new Uint8Array([1, 0, 1, 0, 0, 0, 0, 0]);
  const strengths = new Float32Array([0.15, 0, 0.95, 0, 0, 0, 0, 0]);
  const rows = encodeBraille(dots, 2, 4, strengths);
  assert.equal(rows[0][0].glyph, "⠃");
  const art = braillePaths(rows);
  const radii = [...art.monochrome.matchAll(/a([\d.]+) [\d.]+ 0 1 0/g)].map(
    (match) => Number(match[1]),
  );
  assert.ok(new Set(radii).size > 1);
});

test("hand tones vary smoothly and cropped wrists fade into the page", () => {
  const width = 40;
  const height = 4;
  const rgba = new Uint8ClampedArray(width * height * 4).fill(255);
  rgba.set([70, 70, 70, 255], 10 * 4);
  const { dots, strengths } = rasterizeHandsPixels(rgba, width, height);
  assert.equal(dots[0], 0);
  assert.equal(strengths[0], 0);
  assert.ok(strengths[10] > 0 && strengths[10] < 0.5);
  assert.ok(strengths[20] > 0.8);
  assert.equal(dots[width - 1], 0);
});
