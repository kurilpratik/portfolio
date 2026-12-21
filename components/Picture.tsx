"use client";

import { useLayoutEffect, useRef, useState } from "react";

const TILE = 12;
const DURATION = 1100;

type Status = "idle" | "loading" | "error" | "revealing" | "done";

type Props = { src: string; alt: string; color: string; kb: number };

/** A colour block that fetches its photo on click, then dissolves into it tile by tile. */
export function Picture({ src, alt, color, kb }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const cover = canvas.current;
    const ctx = cover?.getContext("2d");
    if (status !== "revealing" || !cover || !ctx) return;

    const width = (cover.width = cover.clientWidth);
    const height = (cover.height = cover.clientHeight);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, width, height);

    const tiles: { x: number; y: number; at: number }[] = [];
    for (let x = 0; x < width; x += TILE) {
      for (let y = 0; y < height; y += TILE) {
        tiles.push({ x, y, at: (1 - x / width) * 0.6 + Math.random() * 0.4 });
      }
    }
    tiles.sort((a, b) => a.at - b.at);

    let start: number | undefined;
    let next = 0;
    let raf = requestAnimationFrame(function step(now) {
      start ??= now;
      const progress = (now - start) / DURATION;
      while (next < tiles.length && tiles[next].at <= progress) {
        ctx.clearRect(tiles[next].x, tiles[next].y, TILE, TILE);
        next++;
      }
      if (next < tiles.length) raf = requestAnimationFrame(step);
      else setStatus("done");
    });
    return () => cancelAnimationFrame(raf);
  }, [status, color]);

  function onLoad() {
    // The button is about to go, so keep keyboard focus on the picture.
    if (frame.current?.contains(document.activeElement)) frame.current.focus();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStatus(still ? "done" : "revealing");
  }

  const loaded = status === "revealing" || status === "done";
  const label =
    status === "loading"
      ? "Loading"
      : status === "error"
        ? "Could not load. Try again"
        : `Load, ${kb} KB`;

  return (
    <div ref={frame} className="picture" tabIndex={-1} style={{ backgroundColor: color }}>
      {(loaded || status === "loading") && (
        <img
          src={src}
          alt={alt}
          style={{ visibility: loaded ? "visible" : "hidden" }}
          onLoad={onLoad}
          onError={() => setStatus("error")}
        />
      )}
      {status === "revealing" && <canvas ref={canvas} aria-hidden="true" />}
      {!loaded && (
        <button
          type="button"
          aria-label={`${label}: ${alt}`}
          onClick={() => {
            if (status !== "loading") setStatus("loading");
          }}
        >
          {label}
        </button>
      )}
    </div>
  );
}
