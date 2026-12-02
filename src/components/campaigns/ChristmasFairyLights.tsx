"use client";

import React from "react";

interface ChristmasFairyLightsProps {
  bulbCount?: number;
}

const LUXURY_BULB_COLORS = [
  { hex: "#F3E5AB", glow: "rgba(243, 229, 171, 0.75)" }, // Champagne
  { hex: "#D4AF37", glow: "rgba(212, 175, 55, 0.75)" },  // Oro Premium
  { hex: "#FFF8DC", glow: "rgba(255, 248, 220, 0.85)" }, // Blanco Cálido
];

/**
 * Guirnalda de luces cálidas de lujo en Dorado Champagne y Blanco Cálido.
 * Cada ampolleta cuelga exactamente del cable (sin separación) y con espacio suficiente
 * para que el halo luminoso nunca se recorte.
 */
export default function ChristmasFairyLights({ bulbCount = 22 }: ChristmasFairyLightsProps) {
  const width = 1440;
  const segments = Math.max(8, bulbCount);
  const step = width / segments;

  // Generamos arcos suaves exactos (catenaria) donde cada ampolleta cuelga en el punto exacto de la curva
  const wirePoints: string[] = [];
  const bulbs: { x: number; y: number; color: (typeof LUXURY_BULB_COLORS)[number]; delay: number }[] = [];

  for (let i = 0; i < segments; i++) {
    const x0 = i * step;
    const xMid = x0 + step / 2;
    const x1 = x0 + step;
    const sagY = 14; // Caída exacta de cada arco
    wirePoints.push(i === 0 ? `M ${x0} 3 Q ${xMid} ${sagY} ${x1} 3` : `Q ${xMid} ${sagY} ${x1} 3`);

    // Punto medio exacto de una curva Bézier cuadrática (t=0.5): y = 0.25*y0 + 0.5*yc + 0.25*y1
    const bulbY = 0.25 * 3 + 0.5 * sagY + 0.25 * 3; // = 8.5 exacto sobre el cable
    bulbs.push({
      x: xMid,
      y: bulbY,
      color: LUXURY_BULB_COLORS[i % LUXURY_BULB_COLORS.length],
      delay: (i % 4) * 0.6,
    });
  }

  return (
    <div
      aria-hidden="true"
      className="fairy-lights-strip"
      style={{
        position: "relative",
        width: "100%",
        height: "36px",
        overflow: "visible",
        pointerEvents: "none",
        zIndex: 8,
      }}
    >
      <style jsx>{`
        @keyframes luxury-bulb-twinkle {
          0%, 100% {
            opacity: 0.55;
          }
          50% {
            opacity: 1;
          }
        }
        .bulb-glow-group {
          animation: luxury-bulb-twinkle 2.8s ease-in-out infinite;
        }
      `}</style>

      <svg
        width="100%"
        height="42"
        viewBox={`0 0 ${width} 42`}
        preserveAspectRatio="xMidYMin slice"
        style={{ display: "block", overflow: "visible" }}
        fill="none"
      >
        <defs>
          <filter id="goldBulbGlow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Cable dorado oscuro continuo en arcos exactos */}
        <path
          d={wirePoints.join(" ")}
          stroke="#8B6F2B"
          strokeWidth="1.6"
          fill="none"
        />

        {/* Ampolletas conectadas exactamente en (x, y) del cable */}
        {bulbs.map((b, idx) => (
          <g
            key={idx}
            className="bulb-glow-group"
            style={{ animationDelay: `${b.delay}s` }}
          >
            {/* Casquillo unido exactamente al cable */}
            <rect
              x={b.x - 2.6}
              y={b.y - 0.5}
              width="5.2"
              height="4.2"
              rx="1"
              fill="#7A6126"
            />
            {/* Ampolleta con halo sin cortes */}
            <ellipse
              cx={b.x}
              cy={b.y + 8.5}
              rx="4.2"
              ry="6"
              fill={b.color.hex}
              filter="url(#goldBulbGlow)"
            />
            {/* Filamento interior brillante */}
            <ellipse
              cx={b.x}
              cy={b.y + 7.5}
              rx="1.6"
              ry="2.5"
              fill="#FFFFFF"
              opacity="0.75"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
