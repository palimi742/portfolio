// Short, layout-independent entrance animations. Only headings are blurred;
// cards and other content stay crisp while moving into place.
export function revealAnimation(kind, position = 0) {
  const delay = Math.min(Math.max(position, 0), 4) * 48;
  const options = {
    duration: kind === "heading" ? 620 : 380,
    delay,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    fill: "backwards",
  };

  if (kind === "heading") {
    return {
      keyframes: [
        { opacity: 0, transform: "translateY(9px)", filter: "blur(6px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      options,
    };
  }

  if (kind === "art") {
    return {
      keyframes: [{ opacity: 0 }, { opacity: 1 }],
      options: { ...options, duration: 520 },
    };
  }

  return {
    keyframes: [
      { opacity: 0.12, transform: "translateY(10px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    options,
  };
}
