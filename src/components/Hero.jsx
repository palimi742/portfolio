import { motion, useReducedMotion } from "motion/react";

export default function Hero({ bearingLabel }) {
  const reduceMotion = useReducedMotion();
  const reveal = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: "0.65em", rotate: 3 },
    animate: { opacity: 1, y: 0, rotate: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  });
  return (
    <section className="wrap chart-intro">
      <div>
        <div className="eyebrow">
          <span className="dot"></span> CHRISTIAN PALOMO · THE GRAND LINE OF
          CODE{" "}
        </div>
        <h1 className="voyage-title" aria-label="Charting my own Grand Line.">
          <span className="title-opening" aria-hidden="true">
            {["Charting", "my", "own"].map((word, index) => (
              <motion.span
                className="title-word"
                key={word}
                {...reveal(index * 0.1)}
              >
                {word}
                {index < 2 ? " " : ""}
              </motion.span>
            ))}
          </span>
          <br />
          <span className="title-destination accent" aria-hidden="true">
            <motion.span className="title-word" {...reveal(0.35)}>
              Grand Line.
            </motion.span>
            <svg className="title-course" viewBox="0 0 440 38" fill="none">
              <motion.path
                d="M6 26 C105 5 255 8 404 17 L391 7 M404 17 L389 27"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.75 }}
                transition={{ duration: 1.25, delay: 0.8, ease: "easeInOut" }}
              />
            </svg>
          </span>
        </h1>
        <p>
          {" "}
          Computer science student. Web developer. Always exploring.
          <br /> A collection of things I’ve built, one island at a time.{" "}
        </p>
      </div>
      <div className="log-pose log-pose-sourced">
        <div
          className="strawhat-art"
          tabIndex="0"
          aria-label="Straw Hat Pirates flag"
        >
          <img
            className="strawhat-logo"
            src="assets/straw-hat-jolly-roger.png"
            width="999"
            height="601"
            alt="Straw Hat Pirates skull-and-crossbones wearing Luffy’s yellow hat"
          />
          <span>STRAW HAT PIRATES</span>
        </div>
        <a
          className="log-pose-art"
          href="#project-map"
          aria-label="Explore the project map"
          title="Explore the project map"
        >
          <img
            className="log-pose-image"
            src="assets/log-pose-defchris.svg"
            width="400"
            height="350"
            alt="One Piece Log Pose: a glass dome with a suspended magnetic needle on a circular base"
          />
        </a>
        <span className="eyebrow">LOG POSE</span>
        <span id="bearing-label">{bearingLabel}</span>
      </div>
    </section>
  );
}
