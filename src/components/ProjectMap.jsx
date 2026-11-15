import { chartLabel } from "../data/site.js";
import { projects } from "../data/projects.js";

export default function ProjectMap({ selected, visited, onSelect }) {
  const active = projects.find((project) => project.id === selected);
  return (
    <div
      className="chart illustrated-chart"
      aria-label="Interactive nautical chart with project islands"
    >
      <img
        className="chart-artwork"
        src="assets/grand-line-chart.png"
        alt="Illustrated Grand Line-inspired chart with a canal city, library tree, cloud kingdom, mangrove grove and mountain pagodas"
        fetchPriority="high"
      />
      <div className="chart-top">
        <span>THE GRAND LINE · PALOMO'S CHART</span>
        <span>{chartLabel}</span>
      </div>
      {projects.map((project, index) => (
        <button
          key={project.id}
          className="island"
          data-project={project.id}
          style={{
            "--x": project.position.x,
            "--y": project.position.y,
          }}
          aria-label={project.label}
          aria-pressed={selected === project.id}
          onClick={() => onSelect(project.id)}
        >
          <span className="island-number">0{index + 1}</span>
          <strong>{project.island}</strong>
          <small>{project.shortTitle}</small>
        </button>
      ))}
      <div
        className="ship thousand-sunny"
        id="ship"
        style={{ "--ship-x": active.x, "--ship-y": active.y }}
      >
        <img
          src="assets/thousand-sunny-cutout.png"
          alt="Thousand Sunny sailing between project islands"
          width="300"
          height="300"
          decoding="async"
        />
      </div>
      <div className="chart-bottom">
        <span>◌ SELECT AN ISLAND TO OPEN ITS SHIP'S LOG</span>
        <span id="explored">
          0{visited.size} / {String(projects.length).padStart(2, "0")} EXPLORED
        </span>
      </div>
    </div>
  );
}
