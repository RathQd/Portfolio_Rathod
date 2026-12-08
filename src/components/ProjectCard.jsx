import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const ProjectCard = ({ name, description, technologies, projectlink, repo, tag, accent = "#22d3ee" }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div className="project" onMouseMove={onMove} style={{ "--accent": accent, height: "100%" }}>
      <div className="inner">
        <div className="top">
          <span className="tag">{tag}</span>
          <span className="links">
            {repo && <a href={repo} target="_blank" rel="noreferrer" aria-label="Repository"><FaGithub size={18} /></a>}
            {projectlink && <a href={projectlink} target="_blank" rel="noreferrer" aria-label="Live demo"><FiExternalLink size={18} /></a>}
          </span>
        </div>
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="chips">{technologies.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
      </div>
    </div>
  );
};
export default ProjectCard;
