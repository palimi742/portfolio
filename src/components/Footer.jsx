import ZoroQuote from "./ZoroQuote.jsx";
import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  return (
    <footer>
      <div className="farewell">
        <div className="crew-note">
          <ZoroQuote />
        </div>
        <figure className="crew-banner">
          <img
            src="/assets/straw-hat-crew-farewell.png"
            alt="The Straw Hat crew raising their arms together, showing their marks of friendship"
            width="2938"
            height="1378"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
      <SocialLinks className="footer-socials" />
      <div className="site-footer">
        <img src="/assets/strawhat-favicon.png" alt="" width="24" height="24" />
        <span>© {new Date().getFullYear()} Christian Palomo</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
