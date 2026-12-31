import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "work", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Header({ theme, onToggleTheme, onNavigate }) {
  const [active, setActive] = useState("home");
  const headerRef = useRef(null);
  const pending = useRef(null);
  const timeout = useRef(null);
  const reduceMotion = useReducedMotion();
  const dark = theme === "dark";

  useEffect(() => {
    function updateActive() {
      const headerBottom =
        headerRef.current?.getBoundingClientRect().bottom ?? 0;
      const marker = headerBottom + 70;
      let current = "home";
      for (const { id } of links) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker)
          current = id;
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 12
      ) {
        current = "contact";
      }

      // Keep the pill on a chosen destination during smooth scrolling.
      if (pending.current && pending.current !== current) return;
      pending.current = null;
      setActive(current);
    }

    function cancelPending() {
      pending.current = null;
      updateActive();
    }

    function handleKey(event) {
      if (
        [
          "PageUp",
          "PageDown",
          "Home",
          "End",
          "ArrowUp",
          "ArrowDown",
          " ",
        ].includes(event.key)
      )
        cancelPending();
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", cancelPending);
    window.addEventListener("wheel", cancelPending, { passive: true });
    window.addEventListener("touchstart", cancelPending, { passive: true });
    window.addEventListener("keydown", handleKey);
    window.addEventListener("scrollend", cancelPending);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", cancelPending);
      window.removeEventListener("wheel", cancelPending);
      window.removeEventListener("touchstart", cancelPending);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("scrollend", cancelPending);
      window.clearTimeout(timeout.current);
    };
  }, []);

  function selectSection(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    pending.current = id;
    setActive(id);
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => {
      pending.current = null;
    }, 1600);

    const hash = `#${id}`;
    if (window.location.hash !== hash) {
      window.history.pushState(window.history.state, "", hash);
    }

    // A navbar click behaves like switching pages: show the destination
    // immediately so its entrance animation can begin without a scroll delay.
    section.scrollIntoView({ behavior: "instant", block: "start" });
    if (event.detail === 0) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
    onNavigate?.(id);
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        <a
          className="wordmark"
          href="#home"
          aria-label="palomo. — back to home"
          onClick={(event) => selectSection(event, "home")}
        >
          {[..."palomo"].map((letter, index) => (
            <span
              className="brand-letter"
              key={index}
              style={{ "--letter": index }}
              aria-hidden="true"
            >
              {letter}
            </span>
          ))}
          <span className="brand-dot" aria-hidden="true">
            .
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={(event) => selectSection(event, id)}
            >
              {active === id && (
                <motion.span
                  className="nav-bubble"
                  layoutId="active-navigation-pill"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 410,
                          damping: 32,
                          mass: 0.7,
                        }
                  }
                  aria-hidden="true"
                />
              )}
              <span className="nav-label">{label}</span>
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="theme-slot">
            <button
              type="button"
              className="theme-toggle"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={onToggleTheme}
            >
              <span className="theme-label" aria-hidden="true">
                {dark ? "Light" : "Dark"}
              </span>
              <span className="theme-icon" aria-hidden="true">
                {dark ? "☀" : "☾"}
              </span>
            </button>
          </div>
          <a
            className="talk-link"
            href="#contact"
            onClick={(event) => selectSection(event, "contact")}
          >
            Let's talk{" "}
            <span className="wave-hand" aria-hidden="true">
              👋
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
