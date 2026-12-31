import test from "node:test";
import assert from "node:assert/strict";
import { hoverOffset } from "../src/services/braille-hover.mjs";

test("only dots near the pointer are displaced", () => {
  assert.deepEqual(hoverOffset(100, 100, { x: 0, y: 0 }), [0, 0]);
  assert.deepEqual(hoverOffset(100, 100, null), [0, 0]);
  const [x, y] = hoverOffset(10, 0, { x: 0, y: 0 });
  assert.ok(x > 0 && x < 9);
  assert.equal(y, 0);
});

test("dots repel in all directions with a smooth distance falloff", () => {
  assert.ok(hoverOffset(-5, 0, { x: 0, y: 0 })[0] < 0);
  assert.ok(hoverOffset(0, -5, { x: 0, y: 0 })[1] < 0);
  assert.ok(
    hoverOffset(5, 0, { x: 0, y: 0 })[0] >
      hoverOffset(20, 0, { x: 0, y: 0 })[0],
  );
  assert.deepEqual(hoverOffset(0, 0, { x: 0, y: 0 }), [9, 0]);
});
