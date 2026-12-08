import Reveal from "./Reveal";
import { FiMail } from "react-icons/fi";

const GetInTouch = () => (
  <section>
    <div className="container contact">
      <Reveal>
        <div className="eyebrow">// 04 — CONTACT</div>
        <h2 className="section-title">Let's build something <span className="grad-text">intelligent</span></h2>
        <p className="section-sub">Open to conversations about AI engineering, data platforms and LLM‑powered products.</p>
        <a className="btn primary" href="mailto:dharmrajrathod98@gmail.com"><FiMail /> Say hello</a>
      </Reveal>
      <Reveal delay={0.15}>
        <div className="terminal">
          <div className="bar">
            <i style={{ background: "#ff5f57" }} /><i style={{ background: "#febc2e" }} /><i style={{ background: "#28c840" }} />
            <small>GET /api/contact</small>
          </div>
<pre>{`{`}
{"\n  "}<span className="f">"status"</span>: <span className="s">"open_to_opportunities"</span>,
{"\n  "}<span className="f">"location"</span>: <span className="s">"India"</span>,
{"\n  "}<span className="f">"email"</span>: <a href="mailto:dharmrajrathod98@gmail.com" className="s">"dharmrajrathod98@gmail.com"</a>,
{"\n  "}<span className="f">"phone"</span>: <a href="tel:+919979793462" className="s">"+91 9979793462"</a>,
{"\n  "}<span className="f">"github"</span>: <a href="https://github.com/RathQd" target="_blank" rel="noreferrer" className="s">"RathQd"</a>,
{"\n  "}<span className="f">"linkedin"</span>: <a href="https://www.linkedin.com/in/rathqd/" target="_blank" rel="noreferrer" className="s">"rathqd"</a>
{"\n}"}</pre>
        </div>
      </Reveal>
    </div>
  </section>
);
export default GetInTouch;
