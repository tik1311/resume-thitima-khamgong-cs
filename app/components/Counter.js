"use client";

import { useEffect, useRef, useState } from "react";

export default function Counter({ to, prefix = "", suffix = "", duration = 1500, delay = 350 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let raf;
    let startTs;
    const step = (now) => {
      if (startTs === undefined) startTs = now;
      const p = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };

    const t = setTimeout(() => {
      raf = requestAnimationFrame(step);
    }, delay);

    // safety net: guarantee the final value even if rAF is throttled/frozen
    const done = setTimeout(() => setVal(to), delay + duration + 250);

    return () => {
      clearTimeout(t);
      clearTimeout(done);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [to, duration, delay]);

  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}
