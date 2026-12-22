"use client";

import { useEffect, useRef, useState } from "react";

/** How far in from the edge the glass bends light, in px. */
const RIM = 20;
/** How far the bend reaches at the very edge, in px. */
const BEND = 30;

/**
 * Draws the lens for a pill of this size. Red and green hold how far to shift
 * the page behind each pixel (mid-grey is none), blue how close it is to the edge.
 */
function drawLens(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return;

  const image = context.createImageData(width, height);
  const radius = height / 2;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const px = x + 0.5;
      const dy = y + 0.5 - radius;
      // Nearest point on the line through the middle of the pill.
      const dx = px - Math.min(Math.max(px, radius), width - radius);
      const distance = Math.hypot(dx, dy) || 1;
      const edge = Math.min(Math.max(1 - (radius - distance) / RIM, 0), 1);
      const bend = edge * edge;

      const i = (y * width + x) * 4;
      image.data[i] = 127.5 - (dx / distance) * bend * 127.5;
      image.data[i + 1] = 127.5 - (dy / distance) * bend * 127.5;
      image.data[i + 2] = edge * 255;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/**
 * The filter behind the navbar's glass: clear and bent at the rim, frosted in
 * the middle. Only Chromium can use an SVG filter as a backdrop, so elsewhere
 * this renders no filter and the CSS falls back to a plain blur.
 */
export function LiquidGlass() {
  const ref = useRef<SVGSVGElement>(null);
  const [lens, setLens] = useState<string>();

  useEffect(() => {
    const svg = ref.current;
    if (!svg || !("userAgentData" in navigator)) return;

    // CSS gives the svg the size of the folded pill.
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const width = Math.round(contentRect.width);
      const height = Math.round(contentRect.height);
      if (width && height) setLens(drawLens(width, height));
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg className={lens ? "lens ready" : "lens"} ref={ref} aria-hidden="true">
      {lens && (
        <filter
          id="liquid-glass"
          x="0"
          y="0"
          width="1"
          height="1"
          colorInterpolationFilters="sRGB"
        >
          <feImage href={lens} preserveAspectRatio="none" result="lens" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="clear" />
          <feDisplacementMap
            in="clear"
            in2="lens"
            scale={BEND * 2}
            xChannelSelector="R"
            yChannelSelector="G"
            result="bent"
          />
          <feColorMatrix
            in="lens"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1.6 0 0"
            result="rim"
          />
          <feComposite in="bent" in2="rim" operator="in" result="edge" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="frost" />
          <feMerge result="glass">
            <feMergeNode in="frost" />
            <feMergeNode in="edge" />
          </feMerge>
          <feColorMatrix in="glass" type="saturate" values="1.8" />
        </filter>
      )}
    </svg>
  );
}
