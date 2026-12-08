import Reveal from "./Reveal";
import { SiPython, SiFastapi, SiPydantic, SiPostgresql, SiDocker, SiGithubactions, SiReact, SiNodedotjs, SiLangchain, SiPandas, SiGit } from "react-icons/si";
import { TbBrain, TbApi, TbVectorTriangle, TbCloud, TbPlugConnected } from "react-icons/tb";

const stages = [
  { n: "01", title: "Ingest & Store", accent: "#22d3ee", items: [[SiPostgresql, "PostgreSQL"], [TbApi, "REST APIs"], [SiPandas, "Pandas"], [TbCloud, "Cloud"]] },
  { n: "02", title: "Transform", accent: "#a3e635", items: [[SiPython, "Python"], [SiPydantic, "Pydantic"], [TbVectorTriangle, "Embeddings"], [SiGit, "Git"]] },
  { n: "03", title: "Intelligence", accent: "#a78bfa", items: [[TbBrain, "LLMs"], [SiLangchain, "RAG / Agents"], [TbPlugConnected, "MCP"]] },
  { n: "04", title: "Serve & Ship", accent: "#f472b6", items: [[SiFastapi, "FastAPI"], [SiDocker, "Docker"], [SiGithubactions, "CI/CD"], [SiReact, "React"], [SiNodedotjs, "Node.js"]] },
];

const TechStack = () => (
  <section>
    <div className="container">
      <Reveal>
        <div className="eyebrow">// 01 — THE STACK</div>
        <h2 className="section-title">My toolkit, as a <span className="grad-text">data pipeline</span></h2>
        <p className="section-sub">Raw data in, intelligent product out. These are the tools I reach for at every stage.</p>
      </Reveal>
      <div className="pipeline">
        {stages.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.12}>
            <div className="stage" style={{ "--accent": s.accent }}>
              <div className="num">stage_{s.n}</div>
              <h3>{s.title}</h3>
              <div className="chips">
                {s.items.map(([Icon, label]) => (
                  <span className="chip" key={label}><Icon color={s.accent} /> {label}</span>
                ))}
              </div>
              {i < stages.length - 1 && <div className="flow" />}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
export default TechStack;
