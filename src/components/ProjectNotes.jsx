import { useEffect, useRef } from "react";
import { animate } from "motion/mini";
import { projects } from "../data/projects.js";

function ProjectPage({ project, active, shouldAnimate }) {
  const page = useRef(null);
  useEffect(() => {
    if (
      !active ||
      !shouldAnimate ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const animation = animate(
      page.current,
      { opacity: [0, 1], transform: ["translateY(.4rem)", "translateY(0)"] },
      { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
    );
    return () => {
      animation.stop();
      page.current?.style.removeProperty("opacity");
      page.current?.style.removeProperty("transform");
    };
  }, [active, shouldAnimate]);

  return (
    <section
      ref={page}
      className={`project-page${active ? " is-current" : ""}`}
      data-project-page={project.id}
      aria-hidden={!active}
      inert={!active}
    >
      <span className="island-category">{project.category}</span>
      <h3 id={`project-title-${project.id}`}>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag} data-technology={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="notes-divider" />
      <h4>Inside the build</h4>
      <p className="project-detail">{project.detail}</p>
      {project.repository && (
        <a className="project-repository" href={project.repository}>
          View on GitHub
        </a>
      )}
    </section>
  );
}

export default function ProjectNotes({ selected, hasInteracted, onNext }) {
  const index = projects.findIndex((project) => project.id === selected);
  return (
    <aside
      className="field-notes"
      aria-labelledby={`project-title-${selected}`}
    >
      <div className="notes-top">
        <span className="eyebrow">SHIP’S LOG</span>
        <span id="project-index">
          0{index + 1} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>
      {/* Inactive pages still size this shared grid cell, keeping the map steady. */}
      <div className="notes-stack">
        {projects.map((project) => (
          <ProjectPage
            key={project.id}
            project={project}
            active={project.id === selected}
            shouldAnimate={hasInteracted}
          />
        ))}
      </div>
      <div className="notes-footer">
        <span id="island-name" className="island-name-stack">
          {projects.map((project) => (
            <span
              key={project.id}
              aria-hidden={project.id !== selected}
              style={{
                visibility: project.id === selected ? "visible" : "hidden",
              }}
            >{`LANDED AT ${project.island.toUpperCase()}`}</span>
          ))}
        </span>
        <button
          id="next-island"
          aria-label="Explore the next project island"
          onClick={onNext}
        >
          Next island
        </button>
      </div>
    </aside>
  );
}
