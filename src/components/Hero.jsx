export default function Hero({ bearingLabel }) {
  return (
    <section className="wrap chart-intro">
      <div>
        <div className="eyebrow">
          <span className="dot"></span> CHRISTIAN PALOMO · THE GRAND LINE OF
          CODE{" "}
        </div>
        <h1>
          Charting my own
          <br />
          <span className="accent">Grand Line.</span>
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
