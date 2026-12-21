"use client";

import { useEffect, useState, type CSSProperties } from "react";

const SHAPES = [
  { radius: "5px", color: "var(--color-accent)" },
  { radius: "50%", color: "var(--color-role-think)" },
  { radius: "50% 50% 5px 5px", color: "var(--color-hat-hard)" },
];

// Fixed slots (px on the 1440 design) keep seedlings evenly spaced however many are planted.
const SLOTS = [
  1290, 1180, 1345, 1070, 1235, 960, 1125, 850, 1015, 740, 905, 630, 795, 520, 685, 410, 575, 300,
  465,
];
const HEIGHTS = [138, 86, 64, 112, 52, 74, 126, 58, 96];

export function Hero() {
  const [shape, setShape] = useState(0);
  const [night, setNight] = useState(false);
  const [planted, setPlanted] = useState(3);

  // The script in layout.tsx applies a saved theme before paint; pick it up here.
  useEffect(() => {
    setNight(document.documentElement.dataset.theme === "night");
  }, []);

  function toggleNight() {
    const theme = night ? "day" : "night";
    setNight(!night);
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
  }

  return (
    <section className="hero" style={{ "--pop": SHAPES[shape].color } as CSSProperties}>
      <h1>
        Hi, I’m Pratik.
        <br />
        I design{" "}
        <button
          type="button"
          className="shape"
          aria-label="Change the shape and colour"
          style={{ borderRadius: SHAPES[shape].radius }}
          onClick={() => setShape((shape + 1) % SHAPES.length)}
        />{" "}
        and build{" "}
        <button
          type="button"
          className="toggle"
          aria-label="Dark mode"
          aria-pressed={night}
          onClick={toggleNight}
        >
          <i />
        </button>{" "}
        products.
        <br />I speak up for sustainability.{" "}
        <button
          type="button"
          className="leaf"
          aria-label="Plant a seedling"
          onClick={() => setPlanted((n) => Math.min(n + 1, SLOTS.length))}
        />
      </h1>
      <div className="garden" aria-hidden="true">
        {SLOTS.slice(0, planted).map((x, n) => {
          const height = HEIGHTS[n % HEIGHTS.length];
          const style = {
            left: `${((x / 1440) * 100).toFixed(2)}%`,
            "--h": `${height}px`,
            "--s": `${Math.round(height * 0.15 + 12)}px`,
          } as CSSProperties;
          return <i key={x} className="seedling" style={style} />;
        })}
      </div>
    </section>
  );
}
