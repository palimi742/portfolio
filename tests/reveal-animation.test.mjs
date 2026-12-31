import test from "node:test";
import assert from "node:assert/strict";
import { revealAnimation } from "../src/services/reveal-animation.mjs";

test("headings fade, rise, and sharpen into their unmodified position", () => {
  const { keyframes, options } = revealAnimation("heading", 0);
  assert.equal(keyframes[0].filter, "blur(12px)");
  assert.equal(keyframes[0].opacity, 0);
  assert.equal(keyframes[1].filter, "blur(0px)");
  assert.equal(keyframes[1].transform, "translateY(0)");
  assert.equal(keyframes[1].opacity, 1);
  assert.equal(options.fill, "backwards");
  assert.ok(options.duration >= 850);
});

test("cards use a clean fade and rise with a bounded stagger", () => {
  const first = revealAnimation("item", 0);
  const second = revealAnimation("item", 1);
  const later = revealAnimation("item", 100);
  assert.ok(second.options.delay > first.options.delay);
  assert.ok(later.options.delay <= 330);
  assert.ok(!("filter" in first.keyframes[0]));
  assert.equal(first.keyframes[0].opacity, 0);
  assert.ok(first.options.duration >= 600);
});

test("artwork fades without blurring or transforming the SVG", () => {
  const { keyframes } = revealAnimation("art", 0);
  assert.deepEqual(keyframes, [{ opacity: 0 }, { opacity: 1 }]);
});

test("navbar arrivals start headings without a stagger and settle faster", () => {
  const scroll = revealAnimation("heading", 3);
  const navigation = revealAnimation("heading", 3, true);
  assert.equal(navigation.options.delay, 0);
  assert.ok(navigation.options.duration < scroll.options.duration);
  assert.equal(navigation.keyframes[0].opacity, 0);
  assert.equal(navigation.keyframes[0].filter, scroll.keyframes[0].filter);
});

test("navbar arrivals keep the visible card stagger short", () => {
  const first = revealAnimation("item", 0, true);
  const last = revealAnimation("item", 100, true);
  assert.equal(first.options.delay, 0);
  assert.ok(last.options.delay <= 100);
  assert.ok(last.options.duration < revealAnimation("item").options.duration);
});
