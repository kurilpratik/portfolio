"use client";

import { useEffect, useRef, useState } from "react";

const LABELS = ["Tumble the square", "Bounce the circle", "Spin the leaf"];

/** The three navbar shapes, dropped in a pile at the end of the page. */
export function BigShapes() {
  const [fallen, setFallen] = useState(false);
  const [plays, setPlays] = useState([0, 0, 0]);
  const ref = useRef<HTMLDivElement>(null);

  // Hold the fall until the landing spot is on screen, then let it happen once.
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setFallen(true);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pile" data-fallen={fallen} ref={ref}>
      {LABELS.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          onClick={() => setPlays((all) => all.map((n, j) => (j === i ? n + 1 : n)))}
        >
          {/* A new key remounts the shape, which restarts its animation. */}
          <i key={plays[i]} className={plays[i] > 0 ? "play" : undefined} />
        </button>
      ))}
    </div>
  );
}
