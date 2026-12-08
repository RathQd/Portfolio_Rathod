import { useState } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { TbMenu3, TbX } from "react-icons/tb";

export const navLinks = [
  { name: "about", id: "home" },
  { name: "stack", id: "technologies" },
  { name: "projects", id: "projects" },
  { name: "experience", id: "timeline" },
  { name: "contact", id: "get-in-touch" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="nav">
        <a className="logo" href="#home">~/dharmraj<span>_</span></a>
        {navLinks.map((l) => (
          <a key={l.id} className="link" href={`#${l.id}`}>{l.name}</a>
        ))}
        <a className="icon" href="https://www.linkedin.com/in/rathqd/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
        <a className="icon" href="https://github.com/RathQd" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
        <a className="icon" href="https://leetcode.com/u/Rath0d/" target="_blank" rel="noreferrer" aria-label="LeetCode"><SiLeetcode /></a>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <TbX size={24} /> : <TbMenu3 size={24} />}</button>
      </nav>
      {open && (
        <div className="mobile-menu">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>./{l.name}</a>
          ))}
        </div>
      )}
    </>
  );
};
export default Navbar;
