"use client";

import React, { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

/**
 * Nieve física realista impulsada por `react-snowfall` con copos de nieve SVG reales
 * (blanco cristalino + destello dorado sutil de la marca).
 */
export default function ChristmasSnowfall() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const createSvgImage = (svgMarkup: string): Promise<HTMLImageElement> =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
      });

    const whiteFlake = `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DCEEFF" stroke-width="1.8" stroke-linecap="round">
        <line x1="12" y1="2" x2="12" y2="22"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <line x1="4.9" y1="4.9" x2="19.1" y2="19.1"/>
        <line x1="19.1" y1="4.9" x2="4.9" y2="19.1"/>
        <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" stroke="none"/>
      </svg>
    `;

    const goldStarFlake = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#F9C300">
        <path d="M12 2L14.2 9.2L21.5 12L14.2 14.8L12 22L9.8 14.8L2.5 12L9.8 9.2L12 2Z" opacity="0.88"/>
      </svg>
    `;

    Promise.all([createSvgImage(whiteFlake), createSvgImage(goldStarFlake)]).then((loaded) => {
      setImages(loaded);
      setEnabled(true);
    });
  }, []);

  if (!enabled || images.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 8500,
      }}
    >
      <Snowfall
        snowflakeCount={42}
        images={images}
        radius={[6, 15]}
        speed={[0.45, 1.35]}
        wind={[-0.4, 0.9]}
        rotationSpeed={[-0.8, 0.8]}
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
