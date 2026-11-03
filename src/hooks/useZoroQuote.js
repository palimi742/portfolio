import { useEffect, useRef, useState } from "react";
import { createQuoteService } from "../services/quote-service.mjs";

const DEFAULT_HINT = "RORONOA ZORO · RANDOM QUOTE ↗";
function resetLabel(resetsAt) {
  const minutes = Math.max(1, Math.ceil((resetsAt - Date.now()) / 60000));
  const hours = Math.floor(minutes / 60);
  return `${hours ? `${hours}h ` : ""}${minutes % 60}m`;
}
function createService() {
  let storage;
  try {
    storage = window.localStorage;
  } catch {
    /* Service pauses without storage. */
  }
  return createQuoteService({ storage, locks: navigator.locks });
}

export function useZoroQuote() {
  const [service] = useState(createService);
  const [quote, setQuote] = useState("Click for a word from the swordsman.");
  const [hint, setHint] = useState(DEFAULT_HINT);
  const [busy, setBusy] = useState(false);
  const [pose, setPose] = useState(0);
  const requestInFlight = useRef(false);
  const mounted = useRef(true);

  function refreshHint() {
    const status = service.getStatus();
    setHint((previous) =>
      status.reason === "storage"
        ? "ENABLE LOCAL STORAGE TO FETCH QUOTES"
        : status.paused
          ? `LIVE QUOTES RESUME IN ${resetLabel(status.resetsAt)} · CLICK FOR SAVED QUOTES`
          : previous.includes("RESUME IN")
            ? "LIVE QUOTES READY · CLICK ZORO ↗"
            : previous,
    );
  }
  useEffect(() => {
    mounted.current = true;
    refreshHint();
    window.addEventListener("storage", refreshHint);
    window.addEventListener("focus", refreshHint);
    const timer = window.setInterval(refreshHint, 60000);
    return () => {
      mounted.current = false;
      window.removeEventListener("storage", refreshHint);
      window.removeEventListener("focus", refreshHint);
      window.clearInterval(timer);
    };
  }, [service]);

  async function getQuote() {
    if (requestInFlight.current) return;
    requestInFlight.current = true;
    setBusy(true);
    setPose((previous) => (previous + 1) % 4);
    setQuote("A word from the swordsman…");
    try {
      const result = await service.getQuote();
      if (!mounted.current) return;
      setQuote(
        result.quote
          ? `“${result.quote}”`
          : result.reason === "limit"
            ? "Zoro is resting. Fresh quotes return after the reset."
            : result.reason === "storage"
              ? "Enable local storage to fetch and save Zoro quotes."
              : "Zoro took a wrong turn. Try another quote in a moment.",
      );
      setHint(
        result.source === "live"
          ? "ZORO · VIA ANIMECHAN · CLICK FOR ANOTHER ↗"
          : result.source === "saved"
            ? "ZORO · SAVED QUOTE · CLICK FOR ANOTHER ↗"
            : "QUOTE SERVICE UNAVAILABLE · TRY AGAIN ↗",
      );
      refreshHint();
    } finally {
      requestInFlight.current = false;
      if (mounted.current) setBusy(false);
    }
  }
  return { quote, hint, busy, pose, getQuote };
}
