"use client";

import React from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

/**
 * Destello navideño con colores sólidos clásicos (Rojo, Verde Pino, Dorado y Blanco).
 */
export function triggerFestiveSparkle(originX = 0.5, originY = 0.6) {
  if (typeof window === "undefined") return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  confetti({
    particleCount: 42,
    spread: 68,
    startVelocity: 30,
    gravity: 0.9,
    ticks: 150,
    origin: { x: originX, y: originY },
    colors: ["#D4AF37", "#F3E5AB", "#7C1D26", "#FFFFFF"],
    scalar: 0.95,
    zIndex: 9999,
  });
}

interface PoinsettiaFlowerProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Flor Navideña (Poinsettia / Flor de Pascua) en colores navideños sólidos.
 */
export function PoinsettiaFlower({ size = 84, className, style }: PoinsettiaFlowerProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        filter: "drop-shadow(0 6px 12px rgba(0, 0, 0, 0.3))",
        ...style,
      }}
      animate={{ rotate: [-2.5, 2.5, -2.5], scale: [1, 1.03, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 120 120" width={size} height={size} fill="none">
        {/* Hojas verdes de pino/acebo */}
        {[30, 90, 150, 210, 270, 330].map((angle) => (
          <g key={`leaf-${angle}`} transform={`rotate(${angle} 60 60)`}>
            <path
              d="M60 60 C50 38, 52 16, 60 6 C68 16, 70 38, 60 60 Z"
              fill="#166534"
              stroke="#22C55E"
              strokeWidth="1"
            />
            <line x1="60" y1="54" x2="60" y2="14" stroke="#4ADE80" strokeWidth="0.9" opacity="0.6" />
          </g>
        ))}

        {/* Pétalos exteriores rojo Navidad sólido */}
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <g key={`outer-${angle}`} transform={`rotate(${angle} 60 60)`}>
            <path
              d="M60 60 C46 42, 48 20, 60 9 C72 20, 74 42, 60 60 Z"
              fill="#B91C1C"
              stroke="#FCA5A5"
              strokeWidth="0.7"
              strokeOpacity="0.5"
            />
            <line x1="60" y1="54" x2="60" y2="16" stroke="#FECACA" strokeWidth="0.7" opacity="0.45" />
          </g>
        ))}

        {/* Pétalos interiores rojo brillante */}
        {[30, 90, 150, 210, 270, 330].map((angle) => (
          <g key={`inner-${angle}`} transform={`rotate(${angle} 60 60)`}>
            <path
              d="M60 60 C51 47, 53 31, 60 23 C67 31, 69 47, 60 60 Z"
              fill="#DC2626"
            />
          </g>
        ))}

        {/* Pistilos dorados */}
        <circle cx="60" cy="60" r="8.5" fill="#92400E" />
        <circle cx="60" cy="54" r="3.3" fill="#F9C300" />
        <circle cx="65.2" cy="57.5" r="3.3" fill="#FDE047" />
        <circle cx="63.5" cy="64" r="3.3" fill="#F9C300" />
        <circle cx="56.5" cy="64" r="3.3" fill="#FDE047" />
        <circle cx="54.8" cy="57.5" r="3.3" fill="#F9C300" />
        <circle cx="60" cy="60" r="3.5" fill="#FEF08A" />
      </svg>
    </motion.div>
  );
}

/**
 * Santa Claus ilustrado y animado saludando con gorro rojo, barba blanca y saco de regalos.
 */
export function SantaClausIllustration({ size = 110 }: { size?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.35))",
      }}
      animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 140 140" width={size} height={size} fill="none">
        {/* Saco de regalos atrás */}
        <ellipse cx="106" cy="96" rx="22" ry="26" fill="#92400E" stroke="#F9C300" strokeWidth="2" />
        <path d="M98 70 L114 70 L110 80 L102 80 Z" fill="#B91C1C" />

        {/* Cuerpo / Abrigo Rojo Navidad */}
        <path d="M28 126 C28 92, 42 80, 68 80 C94 80, 108 92, 108 126 Z" fill="#B91C1C" />
        {/* Franja blanca central del abrigo */}
        <rect x="61" y="84" width="14" height="42" rx="4" fill="#FFFFFF" />
        {/* Cinturón negro y hebilla dorada */}
        <rect x="31" y="103" width="74" height="10" rx="3" fill="#111827" />
        <rect x="58" y="100" width="20" height="16" rx="3" fill="#F9C300" stroke="#92400E" strokeWidth="2" />
        <rect x="63" y="104" width="10" height="8" rx="1.5" fill="#111827" />

        {/* Brazo saludando */}
        <motion.g
          style={{ transformOrigin: "38px 94px" }}
          animate={{ rotate: [-10, 12, -10] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M36 96 C20 90, 14 78, 18 68" stroke="#B91C1C" strokeWidth="14" strokeLinecap="round" />
          <circle cx="19" cy="67" r="7" fill="#FFFFFF" />
          <circle cx="16" cy="60" r="6.5" fill="#166534" />
        </motion.g>

        {/* Cara */}
        <circle cx="68" cy="56" r="22" fill="#FDBA8C" />
        {/* Mejillas rosadas */}
        <circle cx="55" cy="60" r="4.2" fill="#F87171" opacity="0.65" />
        <circle cx="81" cy="60" r="4.2" fill="#F87171" opacity="0.65" />
        {/* Ojos */}
        <circle cx="60" cy="52" r="2.8" fill="#111827" />
        <circle cx="76" cy="52" r="2.8" fill="#111827" />
        <circle cx="61" cy="51" r="1" fill="#FFFFFF" />
        <circle cx="77" cy="51" r="1" fill="#FFFFFF" />
        {/* Nariz */}
        <circle cx="68" cy="58" r="4" fill="#EF4444" />

        {/* Barba blanca frondosa */}
        <path
          d="M44 58 C42 82, 54 96, 68 96 C82 96, 94 82, 92 58 C86 64, 78 65, 68 65 C58 65, 50 64, 44 58 Z"
          fill="#FFFFFF"
        />
        {/* Bigote blanco */}
        <path d="M52 64 C58 58, 66 60, 68 64 C70 60, 78 58, 84 64 C78 68, 71 68, 68 65 C65 68, 58 68, 52 64 Z" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        {/* Sonrisa */}
        <path d="M62 72 Q68 77 74 72" stroke="#B91C1C" strokeWidth="2.4" strokeLinecap="round" fill="none" />

        {/* Gorro de Santa Claus */}
        <path d="M44 46 C46 22, 74 14, 96 26 C106 32, 110 42, 112 48 L96 48 C90 36, 76 34, 44 46 Z" fill="#B91C1C" />
        {/* Borde blanco del gorro */}
        <rect x="40" y="40" width="56" height="12" rx="6" fill="#FFFFFF" />
        {/* Pompón blanco */}
        <circle cx="113" cy="49" r="7.5" fill="#FFFFFF" />
      </svg>
    </motion.div>
  );
}

/**
 * Trineo de Santa Claus con reno que cruza suavemente por la parte superior del banner.
 */
export function SantaSleighFlyover() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: "28px",
        left: 0,
        right: 0,
        height: "52px",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 5,
      }}
    >
      <motion.div
        initial={{ x: "-220px" }}
        animate={{ x: "calc(100vw + 220px)" }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 4,
        }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          opacity: 0.92,
        }}
      >
        <svg width="165" height="46" viewBox="0 0 180 50" fill="none">
          {/* Trineo rojo y dorado */}
          <path d="M12 36 L62 36 C68 36, 72 30, 68 24 L62 28 L16 28 Z" fill="#B91C1C" stroke="#F9C300" strokeWidth="2" />
          <path d="M8 42 L74 42 C80 42, 84 36, 80 32" stroke="#F9C300" strokeWidth="2.6" strokeLinecap="round" />
          {/* Santa en el trineo */}
          <circle cx="36" cy="18" r="6" fill="#FDBA8C" />
          <path d="M30 15 C32 9, 40 9, 44 14 Z" fill="#B91C1C" />
          <circle cx="44" cy="14" r="2" fill="#FFFFFF" />
          <rect x="28" y="23" width="16" height="9" rx="3" fill="#B91C1C" />
          {/* Regalos en el trineo */}
          <rect x="15" y="18" width="10" height="10" rx="2" fill="#F9C300" />
          <rect x="46" y="20" width="9" height="8" rx="1.5" fill="#166534" />
          {/* Riendas doradas */}
          <line x1="66" y1="26" x2="112" y2="24" stroke="#F9C300" strokeWidth="1.4" strokeDasharray="3 2" />
          {/* Reno 1 */}
          <ellipse cx="126" cy="28" rx="12" ry="6" fill="#92400E" />
          <circle cx="140" cy="21" r="5" fill="#92400E" />
          <circle cx="145" cy="21" r="2.2" fill="#EF4444" />
          <path d="M138 16 L136 10 M141 16 L144 10" stroke="#F9C300" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M118 33 L114 42 M132 33 L137 42" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
          {/* Estela de estrellas doradas */}
          <circle cx="4" cy="24" r="2" fill="#F9C300" />
          <circle cx="158" cy="18" r="2" fill="#FEF08A" />
        </svg>
      </motion.div>
    </div>
  );
}

/**
 * Corona de Navidad tradicional (verde pino, lazo rojo y esferas doradas).
 */
export function ChristmasWreath({ size = 76 }: { size?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        filter: "drop-shadow(0 6px 12px rgba(0, 0, 0, 0.3))",
      }}
      animate={{ rotate: [-2, 2, -2] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 100 100" width={size} height={size} fill="none">
        {/* Aro de pino verde sólido */}
        <circle cx="50" cy="52" r="32" stroke="#14532D" strokeWidth="15" />
        <circle cx="50" cy="52" r="32" stroke="#16A34A" strokeWidth="6" strokeDasharray="8 6" />
        {/* Esferas doradas y rojas alrededor */}
        <circle cx="24" cy="40" r="4.5" fill="#F9C300" />
        <circle cx="76" cy="40" r="4.5" fill="#F9C300" />
        <circle cx="26" cy="68" r="4.5" fill="#DC2626" />
        <circle cx="74" cy="68" r="4.5" fill="#DC2626" />
        <circle cx="50" cy="84" r="5" fill="#F9C300" />
        {/* Lazo rojo superior */}
        <path d="M50 20 C36 8, 26 20, 38 26 L50 22 L62 26 C74 20, 64 8, 50 20 Z" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="0.8" />
        <path d="M46 24 L38 38 L44 38 L50 26 L56 38 L62 38 L54 24 Z" fill="#DC2626" />
        <circle cx="50" cy="21" r="4.5" fill="#F9C300" />
      </svg>
    </motion.div>
  );
}

/**
 * Caja de regalo navideña con cinta dorada.
 */
export function GiftBoxDecor({
  size = 54,
  boxColor = "#B91C1C",
  ribbonColor = "#F9C300",
}: {
  size?: number;
  boxColor?: string;
  ribbonColor?: string;
}) {
  return (
    <motion.div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none">
        {/* Base del regalo */}
        <rect x="14" y="30" width="52" height="40" rx="5" fill={boxColor} />
        {/* Tapa */}
        <rect x="10" y="22" width="60" height="12" rx="4" fill={boxColor} stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.3" />
        {/* Cinta vertical y horizontal */}
        <rect x="35" y="22" width="10" height="48" fill={ribbonColor} />
        <rect x="14" y="45" width="52" height="8" fill={ribbonColor} />
        {/* Moño */}
        <path d="M40 22 C28 10, 20 18, 32 22 Z" fill={ribbonColor} />
        <path d="M40 22 C52 10, 60 18, 48 22 Z" fill={ribbonColor} />
        <circle cx="40" cy="21" r="4" fill="#FEF08A" />
      </svg>
    </motion.div>
  );
}

interface HangingBaublesProps {
  side?: "left" | "right";
}

/**
 * Esferas navideñas colgantes en colores navideños sólidos (Rojo, Dorado y Verde Pino).
 */
export function HangingBaubles({ side = "right" }: HangingBaublesProps) {
  const baubles =
    side === "right"
      ? [
          { id: 1, x: 16, cord: 34, radius: 15, color: "#B91C1C", swing: 4.5, duration: 4.2 },
          { id: 2, x: 56, cord: 58, radius: 18, color: "#F9C300", swing: -3.5, duration: 5.0 },
          { id: 3, x: 98, cord: 28, radius: 14, color: "#15803D", swing: 3.5, duration: 4.6 },
        ]
      : [
          { id: 1, x: 16, cord: 30, radius: 14, color: "#15803D", swing: -3.5, duration: 4.5 },
          { id: 2, x: 56, cord: 54, radius: 17, color: "#B91C1C", swing: 4, duration: 5.0 },
          { id: 3, x: 96, cord: 26, radius: 15, color: "#F9C300", swing: -3, duration: 4.2 },
        ];

  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        width: "126px",
        height: "110px",
        pointerEvents: "none",
      }}
    >
      {baubles.map((b) => (
        <motion.div
          key={b.id}
          style={{
            position: "absolute",
            top: 0,
            left: `${b.x}px`,
            transformOrigin: "top center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
          animate={{ rotate: [b.swing, -b.swing, b.swing] }}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        >
          <div style={{ width: "2px", height: `${b.cord}px`, background: "#F9C300" }} />
          <div style={{ width: "9px", height: "6px", background: "#F9C300", borderRadius: "2px 2px 0 0" }} />
          <div
            style={{
              width: `${b.radius * 2}px`,
              height: `${b.radius * 2}px`,
              borderRadius: "50%",
              backgroundColor: b.color,
              boxShadow: "0 8px 18px rgba(0,0,0,0.35)",
              border: "2px solid rgba(255,255,255,0.4)",
              position: "relative",
            }}
          >
            {/* Brillo sólido tipo ilustración */}
            <div
              style={{
                position: "absolute",
                top: "5px",
                left: "6px",
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.55)",
              }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Arreglo floral navideño de esquina: rama de pino + bayas + Flor de Pascua (Poinsettia).
 */
export function PinePoinsettiaCluster({
  flip = false,
  size = 92,
}: {
  flip?: boolean;
  size?: number;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        pointerEvents: "none",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      <svg
        width={size * 1.15}
        height={size * 0.7}
        viewBox="0 0 130 80"
        fill="none"
        style={{ position: "absolute", left: "-10px", top: "10px" }}
      >
        <path d="M10 42 C36 22, 74 16, 118 26" stroke="#14532D" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M22 36 C44 48, 72 54, 108 46" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
        {[24, 40, 56, 72, 88, 102].map((x, idx) => (
          <g key={idx}>
            <line x1={x} y1="28" x2={x - 6} y2="14" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" />
            <line x1={x} y1="30" x2={x + 8} y2="16" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
            <line x1={x} y1="44" x2={x + 6} y2="58" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ))}
        <circle cx="96" cy="24" r="4.5" fill="#DC2626" />
        <circle cx="105" cy="30" r="4" fill="#F9C300" />
        <circle cx="90" cy="35" r="3.5" fill="#EF4444" />
      </svg>

      <PoinsettiaFlower size={size} />
    </div>
  );
}
