import { useEffect, useRef } from "react";

// Animated neural-network / data-graph background that reacts to the cursor.
const NeuralBackground = () => {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w, h, raf;
    const mouse = { x: -999, y: -999 };
    const resize = () => {
      w = canvas.width = window.innerWidth * devicePixelRatio;
      h = canvas.height = window.innerHeight * devicePixelRatio;
    };
    resize();
    const count = Math.min(90, Math.floor(window.innerWidth / 16));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6,
    }));
    const pulses = [];
    const link = 150 * devicePixelRatio;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120 * devicePixelRatio) { n.x += dx / d; n.y += dy / d; }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx.strokeStyle = `rgba(120,160,255,${(1 - d / link) * 0.22})`;
            ctx.lineWidth = devicePixelRatio * 0.7;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            if (Math.random() < 0.0006 && pulses.length < 25) pulses.push({ a, b, t: 0 });
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = "rgba(167,139,250,0.7)";
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * devicePixelRatio, 0, Math.PI * 2); ctx.fill();
      }
      // data packets travelling along edges
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]; p.t += 0.02;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }
        const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = "#22d3ee"; ctx.shadowColor = "#22d3ee"; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(x, y, 2.2 * devicePixelRatio, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const move = (e) => { mouse.x = e.clientX * devicePixelRatio; mouse.y = e.clientY * devicePixelRatio; };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("mousemove", move); };
  }, []);
  return (
    <>
      <canvas id="neural-bg" ref={ref} style={{ width: "100vw", height: "100vh" }} />
      <div className="glow-orb" style={{ width: 500, height: 500, background: "#22d3ee", top: -150, left: -150 }} />
      <div className="glow-orb" style={{ width: 600, height: 600, background: "#a78bfa", bottom: -200, right: -200 }} />
    </>
  );
};
export default NeuralBackground;
