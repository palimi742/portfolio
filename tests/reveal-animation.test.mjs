import test from "node:test";
import assert from "node:assert/strict";
import { revealAnimation } from "../src/services/reveal-animation.mjs";

test("headings fade, rise, and sharpen into their unmodified position", () => {
  const { keyframes, options } = revealAnimation("heading", 0);
  assert.equal(keyframes[0].filter, "blur(6px)");
  assert.equal(keyframes[0].opacity, 0);
  assert.equal(keyframes[1].filter, "blur(0px)");
  assert.equal(keyframes[1].transform, "translateY(0)");
  assert.equal(keyframes[1].opacity, 1);
  assert.equal(options.fill, "backwards");
});

test("cards use a clean fade and rise with a bounded stagger", () => {
  const first = revealAnimation("item", 0);
  const second = revealAnimation("item", 1);
  const later = revealAnimation("item", 100);
  assert.ok(second.options.delay > first.options.delay);
  assert.ok(later.options.delay <= 200);
  assert.ok(!("filter" in first.keyframes[0]));
});

test("artwork fades without blurring or transforming the SVG", () => {
  const { keyframes } = revealAnimation("art", 0);
  assert.deepEqual(keyframes, [{ opacity: 0 }, { opacity: 1 }]);
});
