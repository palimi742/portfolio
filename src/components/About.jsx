export default function About() {
  return (
    <section id="about" className="page-section" aria-labelledby="about-title">
      <div className="section-heading">
        <h2 id="about-title" data-reveal="heading">
          About
        </h2>
      </div>
      <div className="about-layout">
        <div className="about-copy" data-reveal="item">
          <p>
            I'm Christian, a computer science student at the University of
            Houston. My projects range from web applications to image processing
            and C++ games.
          </p>
          <p>
            I'm part of SHPE's Web Development Committee. Alongside school, I
            work at H-E-B, where teamwork and clear communication are part of my
            everyday life.
          </p>
        </div>
        <div className="education" data-reveal="item">
          <span>Education</span>
          <strong>University of Houston</strong>
          <p>B.S. Computer Science</p>
          <p>Expected December 2027</p>
        </div>
      </div>
    </section>
  );
}
