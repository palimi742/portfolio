export default function Contact() {
  return (
    <section id="contact" className="wrap contact">
      <div className="contact-copy">
        <div className="eyebrow">HAVE SOMETHING IN MIND?</div>
        <h2>
          {" "}
          Let’s build
          <br />
          <a href="mailto:christianpalomo65@gmail.com">
            <span className="serif">something.</span> ↗
          </a>
        </h2>
        <div className="contact-links">
          <a href="mailto:christianpalomo65@gmail.com">
            christianpalomo65@gmail.com ↗
          </a>
          <a
            href="https://www.linkedin.com/in/christian-palomo-437a9a2a8/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
      <figure className="crew-banner">
        <img
          src="assets/straw-hat-crew-farewell.png"
          alt="The Straw Hat crew raising their arms together, showing their marks of friendship"
          width="2938"
          height="1378"
          decoding="async"
        />
      </figure>
    </section>
  );
}
