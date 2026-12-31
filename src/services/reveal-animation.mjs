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
