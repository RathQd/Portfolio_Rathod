import Reveal from "./Reveal";

const items = [
  { hash: "a7f3c21", branch: "HEAD -> main", role: "Senior Analyst", org: "Accenture · Pune", year: "Mar 2026 — present", current: true,
    desc: "Building enterprise GenAI chatbots and RAG solutions on Azure OpenAI (GPT‑4) with vector databases for knowledge discovery. Automating Jira ticket validation and document generation with AI workflows, and shipping secure FastAPI microservices integrated with Jira and ServiceNow." },
  { hash: "4e9b0d8", role: "Digital Specialist Engineer", org: "Infosys · Bengaluru", year: "Jul 2022 — Mar 2026",
    desc: "Designed high‑performance REST APIs for complex insurance business logic, handling 15K–20K requests daily with FastAPI, Pydantic, Redis and PostgreSQL. Worked with Kafka, ADF and PySpark, Dockerized microservices, and set up GitLab CI/CD with Pytest. Received client Reward & Recognition." },
  { hash: "19c6e5a", role: "M.Tech, Computer Science & Engineering", org: "Indian Institute of Information Technology Vadodara", year: "2020 — 2022",
    desc: "Postgraduate study in computer science with a focus on AI, ML and data analytics. Qualified GATE 2020." },
  { hash: "0b2d7f1", role: "B.E., Computer Engineering", org: "Government Engineering College, Bhavnagar", year: "2016 — 2020",
    desc: "Foundation in algorithms, data structures, object‑oriented design and databases." },
];

const certs = ["Infosys Certified Python Programmer", "Infosys Certified GCP Cloud Data Associate", "Infosys Certified AWS Cloud Practitioner", "GATE 2020 Qualified", "Cambridge English B2"];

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
      <Reveal>
        <div className="eyebrow" style={{ marginTop: 10 }}>// certifications</div>
        <div className="chips" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
          {certs.map((c) => <span className="chip" key={c}>✓ {c}</span>)}
        </div>
      </Reveal>
    </div>
  </section>
);
export default ExperienceTimeline;
