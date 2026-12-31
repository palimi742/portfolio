export default function Contact() {
  return (
    <section
      id="contact"
      className="page-section contact"
      aria-labelledby="contact-title"
    >
      <div className="section-heading">
        <h2 id="contact-title" data-reveal="heading">
          Contact
        </h2>
      </div>
      <p data-reveal="item">
        Have a project or opportunity in mind? I'd love to hear from you.
      </p>
      <a
        className="email-link"
        data-reveal="item"
        href="mailto:christianpalomo65@gmail.com"
      >
        christianpalomo65@gmail.com <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
