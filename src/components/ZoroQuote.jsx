import { useZoroQuote } from "../hooks/useZoroQuote.js";
import ZoroArtwork from "./ZoroArtwork.jsx";

export default function ZoroQuote() {
  const { quote, hint, busy, pose, getQuote } = useZoroQuote();
  return (
    <button
      className="sidekick"
      id="sidekick"
      aria-label="Get a random Roronoa Zoro quote"
      aria-busy={busy || undefined}
      data-pose={pose || undefined}
      style={{ "--wander": `${[0, -18, 24, -8][pose]}px` }}
      onClick={getQuote}
    >
      <span className="sidekick-label">THE UNOFFICIAL NAVIGATOR</span>
      <ZoroArtwork />
      <span className="sidekick-line" id="pirate-line" aria-live="polite">
        {quote}
      </span>
      <span className="sidekick-hint">{hint}</span>
    </button>
  );
}
