import test from "node:test";
import assert from "node:assert/strict";
import {
  brailleRevealAnimation,
  revealAnimation,
} from "../src/services/reveal-animation.mjs";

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

test("the dithered assembly starts immediately and resolves in distinct waves", () => {
  const first = brailleRevealAnimation(0, false, "dithered");
  const last = brailleRevealAnimation(17, false, "dithered");
  assert.equal(first.options.delay, 0);
  assert.ok(last.options.delay + last.options.duration <= 1500);
  assert.ok(last.options.delay >= 1000);
  assert.ok(last.options.delay > first.options.delay);
  assert.equal(first.keyframes[0].opacity, 0);
  assert.equal(first.keyframes.at(-1).opacity, 1);
  assert.ok(first.keyframes.every((frame) => !("transform" in frame)));
});

test("the scanline begins immediately and traverses the artwork in about a second", () => {
  const first = brailleRevealAnimation(0, false, "scanline");
  const last = brailleRevealAnimation(17, false, "scanline");
  assert.equal(first.options.delay, 0);
  assert.equal(first.keyframes[0].opacity, 0);
  assert.equal(last.keyframes.at(-1).opacity, 1);
  assert.ok(last.options.delay + last.options.duration <= 1200);
});

test("the particle scramble starts displaced and settles at the original dot positions", () => {
  const first = brailleRevealAnimation(0, false, "scramble");
  const last = brailleRevealAnimation(17, false, "scramble");
  assert.equal(first.options.delay, 0);
  assert.notEqual(first.keyframes[0].transform, last.keyframes[0].transform);
  assert.equal(first.keyframes[0].opacity, 0);
  assert.equal(first.keyframes.at(-1).transform, "translate(0px, 0px)");
  assert.equal(last.keyframes.at(-1).opacity, 1);
  assert.ok(last.options.delay + last.options.duration <= 1500);
  assert.ok(first.options.duration >= 1000);
  assert.equal(first.keyframes[1].opacity, 0.8);
  assert.equal(first.keyframes[0].transform, first.keyframes[1].transform);
});
