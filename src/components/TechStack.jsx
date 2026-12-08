import Reveal from "./Reveal";
import { SiPython, SiFastapi, SiPydantic, SiPostgresql, SiDocker, SiReact, SiApachekafka, SiApacheairflow, SiDatabricks, SiApachespark, SiMongodb, SiRedis, SiGitlab, SiPytest } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { TbApi, TbBrain, TbDatabaseSearch, TbRobot, TbSql, TbMessageChatbot } from "react-icons/tb";

// Every tool here comes from the resume (skills + experience).
const stages = [
  { n: "01", title: "Ingest & Orchestrate", accent: "#22d3ee", items: [[SiApachekafka, "Kafka"], [VscAzure, "Azure Data Factory"], [SiApacheairflow, "Airflow"], [TbApi, "REST APIs"]] },
  { n: "02", title: "Process & Store", accent: "#a3e635", items: [[SiApachespark, "PySpark"], [SiDatabricks, "Databricks"], [TbSql, "SQL"], [SiPostgresql, "PostgreSQL"], [SiMongodb, "MongoDB"], [SiRedis, "Redis"]] },
  { n: "03", title: "Intelligence", accent: "#a78bfa", items: [[TbBrain, "Azure OpenAI · LLMs"], [TbDatabaseSearch, "RAG · Vector DBs"], [TbRobot, "CrewAI · Multi-agent"], [TbMessageChatbot, "Prompt Engineering"]] },
  { n: "04", title: "Serve & Ship", accent: "#f472b6", items: [[SiPython, "Python"], [SiFastapi, "FastAPI"], [SiPydantic, "Pydantic"], [SiDocker, "Docker"], [SiGitlab, "GitLab CI/CD"], [SiPytest, "Pytest"], [VscAzure, "Azure"], [SiReact, "React"]] },
];

const TechStack = () => (
  <section>
    <div className="container">
      <Reveal>
        <div className="eyebrow">// 01 — THE STACK</div>
        <h2 className="section-title">My toolkit, as a <span className="grad-text">data pipeline</span></h2>
        <p className="section-sub">Raw data in, intelligent product out — the tools I use in production, stage by stage.</p>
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
