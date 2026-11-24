import { useRef, useState } from "react";
import { projects } from "../data/projects.js";
import ChartHeading from "./ChartHeading.jsx";
import ProjectMap from "./ProjectMap.jsx";
import ProjectNotes from "./ProjectNotes.jsx";
import ZoroQuote from "./ZoroQuote.jsx";

export default function ProjectVoyage({ onSelectIsland }) {
  const projectRail = useRef(null);
  const [selected, setSelected] = useState(projects[0].id);
  const [visited, setVisited] = useState(() => new Set([projects[0].id]));
  const [hasInteracted, setHasInteracted] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  function selectProject(id) {
    const project = projects.find((item) => item.id === id);
    setSelected(id);
    setVisited((previous) => new Set([...previous, id]));
    if (id !== selected) setHasInteracted(true);
    onSelectIsland(project.island);
    setAnnouncement(
      `Exploring ${project.island}. ${project.title}. Field notes updated.`,
    );
  }
  function nextProject() {
    const index = projects.findIndex((project) => project.id === selected);
    selectProject(projects[(index + 1) % projects.length].id);
  }
  function browseProjects(direction) {
    const rail = projectRail.current;
    const card = rail.firstElementChild;
    const gap = parseFloat(getComputedStyle(rail).columnGap);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <section id="work" className="wrap voyage">
      <ChartHeading />
      <div className="chart-layout" id="project-map">
        <ProjectMap
          selected={selected}
          visited={visited}
          onSelect={selectProject}
        />
        <ProjectNotes
          selected={selected}
          hasInteracted={hasInteracted}
          onNext={nextProject}
        />
      </div>
      <section
        className="project-index"
        id="direct-route"
        aria-labelledby="project-list-title"
      >
        <div className="project-index-heading">
          <h3 id="project-list-title">Take the direct route</h3>
          <div className="project-rail-controls">
            <button
              type="button"
              aria-controls="project-rail"
              onClick={() => browseProjects(-1)}
            >
              <span aria-hidden="true">←</span> Previous
            </button>
            <button
              type="button"
              aria-controls="project-rail"
              onClick={() => browseProjects(1)}
            >
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
        <div
          ref={projectRail}
          className="project-rail"
          id="project-rail"
          role="region"
          aria-label="Project cards"
          tabIndex={0}
        >
          {projects.map((project) => (
            <article className="project-preview" key={project.id}>
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <ul className="project-preview-tags" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag} data-technology={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
              <details>
                <summary>Inside the build</summary>
                <p>{project.detail}</p>
              </details>
              <footer className="project-preview-footer">
                {project.repository && (
                  <a className="project-repository" href={project.repository}>
                    View on GitHub
                  </a>
                )}
              </footer>
            </article>
          ))}
        </div>
      </section>
      <div className="crew-note">
        <ZoroQuote />
      </div>
      <div id="navigation-status" className="sr-only" role="status">
        {announcement}
      </div>
    </section>
  );
}
