import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Activity from "./components/Activity.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Toolkit from "./components/Toolkit.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useTheme } from "./hooks/useTheme.js";
import { usePageReveal } from "./hooks/usePageReveal.js";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { pageRef, revealSection } = usePageReveal();

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={revealSection}
      />
      <main className="page" ref={pageRef}>
        <Hero />
        <Activity />
        <Projects />
        <About />
        <Toolkit />
        <Contact />
        <Footer />
      </main>
      <div className="bottom-blur" aria-hidden="true">
        <span className="blur-soft" />
        <span className="blur-medium" />
        <span className="blur-deep" />
      </div>
    </>
  );
}
