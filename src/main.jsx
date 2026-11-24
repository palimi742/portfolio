import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/index.css";

// A reload starts a fresh visit; normal visits still support section links.
if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  history.scrollRestoration = "manual";
  history.replaceState(history.state, "", location.pathname + location.search);
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

createRoot(document.getElementById("root")).render(<App />);
