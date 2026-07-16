"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    let pending = Array.from(document.querySelectorAll(".reveal"));

    const reveal = () => {
      const trigger = window.innerHeight * 0.88;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top < trigger) {
          el.classList.add("show");
          return false;
        }
        return true;
      });
      if (pending.length === 0) cleanup();
    };

    const cleanup = () => {
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", reveal);
    };

    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", reveal);
    reveal(); // reveal whatever is already in view on load

    return cleanup;
  }, []);

  return null;
}
