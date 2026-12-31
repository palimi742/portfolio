import { BRAILLE_REVEAL_STYLE } from "./braille-art.mjs";

// Short, layout-independent entrance animations. Only headings are blurred;
// cards and other content stay crisp while moving into place.
export function revealAnimation(kind, position = 0, navigation = false) {
  const delay = navigation
    ? kind === "heading"
      ? 0
      : Math.min(Math.max(position, 0), 3) * 32
    : Math.min(Math.max(position, 0), 4) * 82;
  const options = {
    duration: navigation
      ? kind === "heading"
        ? 650
        : 460
      : kind === "heading"
        ? 900
        : 680,
    delay,
    easing: "cubic-bezier(0.2, 0.65, 0.27, 1)",
    fill: "backwards",
  };

  if (kind === "heading") {
    return {
      keyframes: [
        { opacity: 0, transform: "translateY(19px)", filter: "blur(12px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      options,
    };
  }

  if (kind === "art") {
    return {
      keyframes: [{ opacity: 0 }, { opacity: 1 }],
      options: { ...options, duration: navigation ? 520 : 760 },
    };
  }

  return {
    keyframes: [
      { opacity: 0, transform: "translateY(20px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    options,
  };
}

// Shared timing for the artwork reveal variations. All effects finish at
// the original dot positions and colors.
export function brailleRevealAnimation(
  batch,
  navigation = false,
  style = BRAILLE_REVEAL_STYLE,
) {
  if (style === "scramble") {
    const index = Math.min(Math.max(batch, 0), 17);
    // Use a different deterministic displacement for every scattered group.
    const angle = index * 2.399963;
    const radius = 20 + ((index * 7) % 5) * 6;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.7;
    const translate = (amount) =>
      `translate(${(x * amount).toFixed(2)}px, ${(y * amount).toFixed(2)}px)`;
    return {
      keyframes: [
        { opacity: 0, transform: translate(1), offset: 0 },
        { opacity: 0.8, transform: translate(1), offset: 0.1 },
        { opacity: 0.85, transform: translate(0.8), offset: 0.3 },
        { opacity: 0.93, transform: translate(-0.22), offset: 0.53 },
        { opacity: 1, transform: translate(0.1), offset: 0.72 },
        { opacity: 1, transform: "translate(0px, 0px)", offset: 1 },
      ],
      options: {
        duration: navigation ? 1000 : 1260,
        delay: index * (navigation ? 8 : 10),
        easing: "linear",
        fill: "backwards",
      },
    };
  }

  if (style === "scanline") {
    return {
      keyframes: [
        { opacity: 0, offset: 0 },
        { opacity: 0.5, offset: 0.24 },
        { opacity: 1, offset: 1 },
      ],
      options: {
        duration: navigation ? 170 : 220,
        delay: Math.min(Math.max(batch, 0), 17) * (navigation ? 36 : 52),
        easing: "linear",
        fill: "backwards",
      },
    };
  }
  const delay = Math.min(Math.max(batch, 0), 17) * (navigation ? 50 : 68);
  return {
    keyframes: [
      { opacity: 0, offset: 0 },
      { opacity: 0.2, offset: 0.18 },
      { opacity: 0.78, offset: 0.58 },
      { opacity: 1, offset: 1 },
    ],
    options: {
      duration: navigation ? 260 : 310,
      delay,
      easing: "linear",
      fill: "backwards",
    },
  };
}
