import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const projects = [
  { name: "Goods Warehouse ADP", tag: "AI · ML · Data", accent: "#a78bfa",
    description: "Connects warehouses, vendors and third‑party apps for 2–3 hour delivery, using AI/ML and cloud for automated data processing.",
    technologies: ["Android", "ML Kit", "Cloud"], projectlink: "https://gwadp-2c6dd.web.app/", repo: "" },
  { name: "Collaborative Event Management", tag: "Backend", accent: "#22d3ee",
    description: "FastAPI app for secure event creation, sharing, versioning and real‑time email updates.",
    technologies: ["FastAPI", "Pydantic", "Docker", "PostgreSQL"],
    projectlink: "https://Collaborative-event-management-system-0qep.onrender.com/docs", repo: "https://github.com/RathQd/Collaborative-Event-Management-System" },
  { name: "Social Media Backend", tag: "Backend · CI/CD", accent: "#a3e635",
    description: "JWT auth, Pydantic validation, Alembic migrations, GitHub Actions CI/CD and Dockerized deployment.",
    technologies: ["FastAPI", "Alembic", "PostgreSQL", "GitHub Actions"], projectlink: "", repo: "https://github.com/RathQd/python_fastapi/tree/dev_fastapi" },
  { name: "JobGlu", tag: "Full‑stack", accent: "#f472b6",
    description: "Job portal with React and JSON‑Server for job management, Dockerized for seamless deployment.",
    technologies: ["React", "JSON‑Server", "Chakra UI", "Docker"], projectlink: "https://jobglu.onrender.com/", repo: "https://github.com/RathQd/JobGlu" },
  { name: "This Portfolio", tag: "Frontend", accent: "#22d3ee",
    description: "React + framer‑motion site with a live canvas neural‑network background and pipeline‑themed design.",
    technologies: ["React", "Framer Motion", "Canvas", "Docker"], projectlink: "https://dharmrajrathod6.onrender.com/", repo: "https://github.com/RathQd/Portfolio_Rathod" },
];

const ProjectList = () => (
  <section>
    <div className="container">
      <Reveal>
        <div className="eyebrow">// 02 — SELECTED WORK</div>
        <h2 className="section-title">Things I've <span className="grad-text">shipped</span></h2>
        <p className="section-sub">Backends, data workflows and intelligent apps — built, containerized and deployed.</p>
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
