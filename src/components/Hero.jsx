import HandsBraille from "./HandsBraille.jsx";
import SocialLinks from "./SocialLinks.jsx";
import ZoroQuote from "./ZoroQuote.jsx";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true">
        <div className="dot-field dot-field-outer"></div>
        <div className="dot-field dot-field-inner"></div>
      </div>
      <HandsBraille />
      <div className="hero-profile">
        <div className="hero-content">
          <img
            className="profile-avatar"
            data-reveal="item"
            src="/assets/luffy-side.jpg"
            alt="Luffy wearing his straw hat"
            width="716"
            height="716"
            fetchPriority="high"
          />
          <h1 id="hero-title" data-reveal="heading">
            Christian Palomo<span>.</span>
          </h1>
          <p className="hero-role" data-reveal="item">
            Computer science student &amp; developer.
          </p>
          <p className="hero-location" data-reveal="item">
            Based in Houston, Texas
          </p>
          <p className="hero-description" data-reveal="item">
            I enjoy building useful software, exploring how things work, and
            learning something new along the way.
          </p>
          <SocialLinks className="hero-links" />
        </div>
        <div className="hero-sidekick" data-reveal="item">
          <ZoroQuote />
        </div>
      </div>
    </section>
  );
}
