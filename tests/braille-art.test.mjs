import test from "node:test";
import assert from "node:assert/strict";
import {
  encodeBraille,
  braillePaths,
  classifyLisbonPixels,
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
    () => classifyLisbonPixels(new Uint8Array(3), 2, 4),
    RangeError,
  );
});

test("masked artwork retains transparency outside the photograph's traced regions", () => {
  const width = 208;
  const height = 128;
  const rgba = new Uint8ClampedArray(width * height * 4).fill(255);
  const dots = classifyLisbonPixels(rgba, width, height);
  assert.equal(dots[0], 0);
  assert.ok(dots.some((value) => value === 1));
  assert.ok(!dots.some((value) => value === 2));
});

test("the flower becomes red dots without coloring the hands", () => {
  const width = 208;
  const height = 112;
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < rgba.length; i += 4) {
    rgba.set([150, 30, 45, 255], i);
  }
  const dots = classifyLisbonPixels(rgba, width, height);
  assert.ok(dots.some((value) => value === 2));
  assert.ok(dots.some((value) => value === 1));
  assert.equal(dots[0], 0);
});
