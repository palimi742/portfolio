export default function About() {
  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        <div>
          <span className="eyebrow">MEET THE DEVELOPER</span>
          <h2>
            Learning by
            <br />
            <span className="serif">building.</span>
          </h2>
          <figure className="portrait">
            <img
              src="assets/christian-palomo-portrait.png"
              alt="Christian Palomo smiling"
              width="1086"
              height="1448"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              {" "}
              Christian Palomo <span>University of Houston</span>
            </figcaption>
          </figure>
        </div>
        <div className="about-copy">
          <p>
            {" "}
            I'm Christian, a computer science student at the University of
            Houston, working toward my B.S. in December 2027.{" "}
          </p>
          <p>
            {" "}
            My projects span web applications, image processing, and C++ games.
            I enjoy understanding how things work, from implementing an
            algorithm from scratch to putting together a useful interface.{" "}
          </p>
          <p>
            {" "}
            I'm also part of SHPE's Web Development Committee. Alongside school,
            I work at H-E-B, where clear communication, teamwork, and a steady
            pace matter every day.{" "}
          </p>
          <div className="education">
            <span className="dot"></span>
            <div>
              <strong>University of Houston</strong>
              <span>B.S. Computer Science · Expected December 2027</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
