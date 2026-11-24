import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProjectVoyage from "./components/ProjectVoyage.jsx";
import About from "./components/About.jsx";
import Toolkit from "./components/Toolkit.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { projects } from "./data/projects.js";

export default function App() {
  const [night, setNight] = useState(false);
  const [bearingLabel, setBearingLabel] = useState(projects[0].island);

  useEffect(() => {
    document.body.classList.toggle("night", night);
  }, [night]);

  useEffect(() => {
    if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    // Hash links opened directly must wait until React has mounted their targets.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <Header
        night={night}
        onToggleTheme={() => setNight((value) => !value)}
        onNavigate={setBearingLabel}
      />
      <main>
        <Hero bearingLabel={bearingLabel} />
        <ProjectVoyage onSelectIsland={setBearingLabel} />
        <About />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
