"use client";

import React, { useState } from "react";
import { Sparkles, X, TreePine, Gift } from "lucide-react";

interface ChristmasMarqueeProps {
  onClose?: () => void;
}

export default function ChristmasMarquee({ onClose }: ChristmasMarqueeProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const festiveItems = [
    { text: "FELIZ NAVIDAD PATAGONIA · CELEBRAMOS DICIEMBRE JUNTO A TU HOGAR Y TUS PROYECTOS", badge: "NAVIDAD 2026" },
    { text: "PREPARA TU QUINCHO Y FOGÓN PARA LAS FIESTAS DE FIN DE AÑO", badge: null },
    { text: "MUEBLES ZANZINI Y TERMINACIONES CON ENTREGA INMEDIATA EN PUNTA ARENAS", badge: "HOGAR" },
    { text: "DESPACHO REGIONAL A PUNTA ARENAS, NATALES, PORVENIR Y TODA MAGALLANES", badge: null },
    { text: "ASESORÍA TÉCNICA Y CUBICACIÓN PARA CIERRE DE OBRAS DE FIN DE AÑO", badge: "B2B" },
  ];

  const repeatedItems = [...festiveItems, ...festiveItems, ...festiveItems];

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        backgroundColor: "#0B1320",
        color: "#F8F6F0",
        height: "40px",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.3)",
        borderBottom: "2px solid #D4AF37",
        zIndex: 10000,
        fontFamily: "var(--font-body)",
        fontSize: "11px",
        fontWeight: 800,
        letterSpacing: "0.14em",
      }}
      role="region"
      aria-label="Aviso de temporada navideña"
    >
      <style jsx global>{`
        @keyframes christmas-marquee-scroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .christmas-marquee-track {
          display: flex;
          align-items: center;
          white-space: nowrap;
          animation: christmas-marquee-scroll 46s linear infinite;
          padding-right: 50px;
        }
        .christmas-marquee-track:hover {
          animation-play-state: paused;
        }
        .christmas-marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-right: 52px;
          text-transform: uppercase;
        }
        .christmas-marquee-badge {
          background-color: #D4AF37;
          color: #0B1320;
          font-size: 9px;
          font-weight: 900;
          padding: 2px 9px;
          border-radius: 100px;
          letter-spacing: 0.1em;
        }
      `}</style>

      <div className="christmas-marquee-track">
        {repeatedItems.map((item, index) => (
          <span key={index} className="christmas-marquee-item">
            {index % 3 === 0 ? (
              <Sparkles size={13} style={{ color: "#F9C300" }} />
            ) : index % 3 === 1 ? (
              <TreePine size={13} style={{ color: "#4ADE80" }} />
            ) : (
              <Gift size={13} style={{ color: "#F9C300" }} />
            )}
            <span>{item.text}</span>
            {item.badge && (
              <span className="christmas-marquee-badge">{item.badge}</span>
            )}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={handleClose}
        aria-label="Cerrar barra navideña"
        style={{
          position: "absolute",
          right: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(14, 31, 51, 0.85)",
          border: "1px solid rgba(249, 195, 0, 0.45)",
          color: "#FFFFFF",
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 10001,
        }}
      >
        <X size={12} />
      </button>
    </div>
  );
}
