export default function Toolkit() {
  return (
    <section className="wrap skills section">
      <div className="section-heading">
        <h2>My toolkit</h2>
        <span>TOOLS I WORK WITH</span>
      </div>
      <div className="skill-row">
        <span>01 / LANGUAGES</span>
        <p>Python · JavaScript · C++ · C · SQL · HTML &amp; CSS</p>
      </div>
      <div className="skill-row">
        <span>02 / FRAMEWORKS &amp; LIBRARIES</span>
        <p>React · Node.js · Express.js · OpenCV · NumPy</p>
      </div>
      <div className="skill-row">
        <span>03 / PLATFORMS &amp; TOOLS</span>
        <p>
          {" "}
          Git &amp; GitHub · Firebase · MySQL · MySQL Workbench · Linux ·
          Netlify{" "}
        </p>
      </div>
    </section>
  );
}
