import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiArrowRight } from "react-icons/fi";

const roles = ["AI Engineer", "Data Engineer", "LLM & Agent Builder", "Backend / API Engineer"];

const useTyping = (words) => {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1400);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDel(false); setI(i + 1); }
      }
    }, del ? 40 : 85);
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
};

const codeLines = [
  <><span className="c"># agent.py — what I build</span></>,
  <><span className="k">from</span> dharmraj <span className="k">import</span> LLM, Pipeline, MCP</>,
  <> </>,
  <>pipeline = <span className="f">Pipeline</span>(</>,
  <>    source=<span className="s">"postgres://events"</span>,</>,
  <>    transform=[<span className="f">clean</span>, <span className="f">embed</span>, <span className="f">index</span>],</>,
  <>)</>,
  <>agent = <span className="f">LLM</span>(tools=<span className="f">MCP</span>.<span className="f">discover</span>(), rag=pipeline)</>,
  <> </>,
  <><span className="k">await</span> agent.<span className="f">run</span>(<span className="s">"automate the workflow"</span>)</>,
  <><span className="c"># ✓ 1,284 records processed in </span><span className="n">0.42s</span></>,
];

const Hero = () => {
  const typed = useTyping(roles);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown >= codeLines.length) return;
    const t = setTimeout(() => setShown(shown + 1), 260);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <section className="hero">
      <div className="container hero-grid">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="badge"><span className="dot" /> Senior Analyst @ Accenture</span>
          <h1>Dharmraj <span className="grad-text">Rathod</span></h1>
          <div className="typed">&gt; {typed}<span className="caret">&nbsp;</span></div>
          <p className="lead">
            I build intelligent systems end‑to‑end — from data pipelines and scalable FastAPI backends
            to LLM‑powered chat apps and MCP agents that automate real workflows.
          </p>
          <div className="cta">
            <a className="btn primary" href="#projects">View work <FiArrowRight /></a>
            <a className="btn ghost" href="/DharmrajRathod.pdf" download><FiDownload /> resume.pdf</a>
          </div>
          <div className="stats">
            <div><b className="grad-text">4+</b><span>years shipping</span></div>
            <div><b className="grad-text">LLM</b><span>agents · RAG · MCP</span></div>
            <div><b className="grad-text">M.Tech</b><span>AI / ML research</span></div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
          <div className="avatar"><img src="/dharam1.PNG" alt="Dharmraj Rathod" /></div>
          <div className="terminal">
            <div className="bar">
              <i style={{ background: "#ff5f57" }} /><i style={{ background: "#febc2e" }} /><i style={{ background: "#28c840" }} />
              <small>python agent.py</small>
            </div>
            <pre>{codeLines.slice(0, shown).map((l, k) => <div key={k}>{l}</div>)}</pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;
