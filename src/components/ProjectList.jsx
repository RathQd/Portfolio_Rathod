import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const projects = [
  { name: "This Portfolio", tag: "Frontend", accent: "#22d3ee",
    description: "React + framer‑motion site with a live canvas neural‑network background and pipeline‑themed design.",
    technologies: ["React", "Framer Motion", "Canvas", "Docker"], projectlink: "https://dharmrajrathod6.onrender.com/", repo: "https://github.com/RathQd/Portfolio_Rathod" },
  { name: "Collaborative Event Management", tag: "Backend", accent: "#22d3ee",
    description: "FastAPI app for secure event creation, sharing, versioning and real‑time email updates.",
    technologies: ["FastAPI", "Pydantic", "Docker", "PostgreSQL"],
    projectlink: "https://Collaborative-event-management-system-0qep.onrender.com/docs", repo: "https://github.com/RathQd/Collaborative-Event-Management-System" },
  { name: "Social Media Backend", tag: "Backend", accent: "#a3e635",
    description: "JWT authentication, Pydantic validation, Alembic migrations and Dockerized deployment.",
    technologies: ["FastAPI", "Alembic", "PostgreSQL", "JWT"], projectlink: "", repo: "https://github.com/RathQd/python_fastapi/tree/dev_fastapi" },
  { name: "JobGlu", tag: "Frontend showcase", accent: "#f472b6",
    description: "Frontend showcase of a job portal UI in React and Chakra UI, using JSON‑Server as a mock API.",
    technologies: ["React", "Chakra UI", "JSON‑Server"], projectlink: "https://jobglu.onrender.com/", repo: "https://github.com/RathQd/JobGlu" },
  { name: "Goods Warehouse ADP", tag: "AI · ML · Data", accent: "#a78bfa",
    description: "Connects warehouses, vendors and third‑party apps for 2–3 hour delivery, using AI/ML and cloud for automated data processing.",
    technologies: ["Android", "ML Kit", "Cloud"], projectlink: "https://gwadp-2c6dd.web.app/", repo: "" },
];

const ProjectList = () => (
  <section>
    <div className="container">
      <Reveal>
        <div className="eyebrow">// 02 — SELECTED WORK</div>
        <h2 className="section-title">Things I've <span className="grad-text">shipped</span></h2>
        <p className="section-sub">Backends, data workflows and intelligent apps. Every backend ships Dockerized with a GitHub Actions CI/CD pipeline.</p>
      </Reveal>
      <div className="projects">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 0.1}><ProjectCard {...p} /></Reveal>
        ))}
      </div>
    </div>
  </section>
);
export default ProjectList;
