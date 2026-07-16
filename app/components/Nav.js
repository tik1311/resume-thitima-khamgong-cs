"use client";

import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav>
      <div className="logo">
        Thitima<span>.</span>
      </div>
      <div className={`nav-links${open ? " open" : ""}`}>
        <a onClick={close} href="#education">Education</a>
        <a onClick={close} href="#about">About</a>
        <a onClick={close} href="#projects">Projects</a>
        <a onClick={close} href="#skills">Skills</a>
        <a onClick={close} href="#contact">Contact</a>
      </div>
      <button
        className="menu-btn"
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
      >
        ☰
      </button>
    </nav>
  );
}
