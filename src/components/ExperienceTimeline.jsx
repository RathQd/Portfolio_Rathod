import Reveal from "./Reveal";

const items = [
  { hash: "a7f3c21", branch: "HEAD -> main", role: "Senior Analyst", org: "Accenture", year: "2026 — present", current: true,
    desc: "Building intelligent chat applications and automating workflows with AI, LLMs, MCP and cloud technologies." },
  { hash: "4e9b0d8", role: "Digital Specialist Engineer", org: "Infosys", year: "2022 — 2026",
    desc: "Developed REST APIs and automated data workflows using the Python stack and cloud technologies." },
  { hash: "19c6e5a", role: "M.Tech CSE — Research", org: "Indian Institute of Information Technology", year: "",
    desc: "Deepened expertise in AI, ML and data analytics; hands‑on with big data technologies and statistical analysis for real‑world problems." },
  { hash: "0b2d7f1", role: "B.E. Computer Science", org: "Government Engineering College", year: "",
    desc: "Foundation in software development, data structures, algorithms, databases and networking." },
];

const ExperienceTimeline = () => (
  <section>
    <div className="container">
      <Reveal>
        <div className="eyebrow">// 03 — git log --career</div>
        <h2 className="section-title">Professional <span className="grad-text">journey</span></h2>
        <p className="section-sub">Every commit that got me here.</p>
      </Reveal>
      <div className="log">
        {items.map((it, i) => (
          <Reveal key={it.hash} delay={i * 0.08}>
            <div className={`commit ${it.current ? "current" : ""}`}>
              <div className="hash">commit {it.hash} {it.branch && <b>({it.branch})</b>} {it.year && `· ${it.year}`}</div>
              <h3>{it.role}</h3>
              <div className="org">@ {it.org}</div>
              <p>{it.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
export default ExperienceTimeline;
