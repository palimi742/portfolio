import { useState } from "react";
import { projects } from "../data/projects.js";
import ChartHeading from "./ChartHeading.jsx";
import ProjectMap from "./ProjectMap.jsx";
import ProjectNotes from "./ProjectNotes.jsx";
import ZoroQuote from "./ZoroQuote.jsx";

export default function ProjectVoyage({ onSelectIsland }) {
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
      <div className="voyage-bottom">
        <div className="project-index" aria-label="Project list">
          <span className="eyebrow">TAKE THE DIRECT ROUTE</span>
          {projects.map((project, index) => (
            <button
              key={project.id}
              data-project={project.id}
              aria-pressed={selected === project.id}
              onClick={() => selectProject(project.id)}
            >
              <span>0{index + 1}</span> {project.shortTitle} <span>↗</span>
            </button>
          ))}
        </div>
        <div className="crew-note">
          <ZoroQuote />
        </div>
      </div>
      <div id="navigation-status" className="sr-only" role="status">
        {announcement}
      </div>
    </section>
  );
}
