import { useState, useSyncExternalStore } from "react";
import { projects } from "../data/projects.js";

const outbreak = {
  id: "outbreak-tracker",
  title: "Outbreak Tracker",
  category: "FULL-STACK APPLICATION · DEC 2026",
  description:
    "An interactive global disease surveillance map with historical data and regional reporting.",
  tags: ["React", "D3", "PostgreSQL", "Node.js", "Vercel"],
  live: "https://disease-outbreak-nu.vercel.app",
  detail:
    "Visualizes reported disease observations with an interactive globe, a searchable disease catalog, and historical views.",
};

const allProjects = [outbreak, ...projects];
const narrowScreen = "(max-width: 700px)";

function subscribe(callback) {
  const media = window.matchMedia(narrowScreen);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function isNarrow() {
  return window.matchMedia(narrowScreen).matches;
}

function ProjectCard({ project, open, onToggle }) {
  const detailsId = `details-${project.id}`;
  return (
    <article className="project" data-reveal="item">
      <div className="project-top">
        <p className="project-category">
          {project.category.replace(" · ", " / ")}
        </p>
        {project.live && (
          <a
            className="project-link"
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live site ↗
          </a>
        )}
        {project.repository && (
          <a
            className="project-link"
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source ↗
          </a>
        )}
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ul className="tech-list" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag} data-tech={tag}>
            {tag}
          </li>
        ))}
      </ul>
      <button
        className="details-toggle"
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={onToggle}
      >
        <span className="details-chevron" aria-hidden="true"></span>
        Details
      </button>
      <div
        className="project-details"
        id={detailsId}
        data-open={open}
        aria-hidden={!open}
      >
        <div className="project-details-inner">
          <p>{project.detail}</p>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const singleColumn = useSyncExternalStore(subscribe, isNarrow, () => false);
  const [expanded, setExpanded] = useState({});
  // Independent columns avoid grid-row stretching and prevent a change in
  // one column from repositioning cards in the other column.
  const columns = singleColumn
    ? [allProjects]
    : [
        allProjects.filter((_, i) => i % 2 === 0),
        allProjects.filter((_, i) => i % 2 !== 0),
      ];

  return (
    <section
      id="work"
      className="page-section"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <h2 id="projects-title" data-reveal="heading">
          Projects
        </h2>
        <a
          className="text-link"
          href="https://github.com/palimi742"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
      </div>
      <div className="project-list">
        {columns.map((column, index) => (
          <div className="project-column" key={index}>
            {column.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                open={Boolean(expanded[project.id])}
                onToggle={() =>
                  setExpanded((previous) => ({
                    ...previous,
                    [project.id]: !previous[project.id],
                  }))
                }
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
