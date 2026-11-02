"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Flame, Bath, Home as HomeIcon, Building2, CheckCircle2, MessageSquare } from "lucide-react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/constants";

interface RemodelingAxis {
  id: number;
  number: string;
  categoryName: string;
  title: string;
  hook: string;
  keyProducts: string[];
  image: string;
  link: string;
  ctaText: string;
  tagline: string;
  icon: React.ReactNode;
}

const AXES: RemodelingAxis[] = [
  {
    id: 1,
    number: "01",
    categoryName: "Exteriores & Encuentro",
    title: "Especial Quincho Austral",
    hook: "“Prepara el quincho familiar para las fiestas de fin de año.”",
    keyProducts: [
      "Cerámicos de alto tráfico",
      "Adhesivos para clima frío",
      "Iluminación exterior",
      "Perfiles y techumbre"
    ],
    image: "/images/home-quincho.png",
    link: "/tienda?category=ceramicas",
    ctaText: "Ver Materiales para Quincho",
    tagline: "Resistencia al Viento & Asados de Temporada",
    icon: <Flame size={18} />
  },
  {
    id: 2,
    number: "02",
    categoryName: "Espacios Interiores",
    title: "Renovación Baño & Cocina",
    hook: "“Calcula tus m² con nuestra calculadora y llévate el pack con merma calculada.”",
    keyProducts: [
      "Porcelanatos y cerámicos de muro",
      "Grifería técnica de ahorro",
      "Pisos flotantes de alta densidad",
      "Muebles auxiliares y cubiertas"
    ],
    image: "/images/home-cocina.png",
    link: "/tienda?category=cocina",
    ctaText: "Ver Cerámicas & Sanitarios",
    tagline: "Cubicación Exacta con Merma Incluida",
    icon: <Bath size={18} />
  },
  {
    id: 3,
    number: "03",
    categoryName: "Línea Zanzini & Confort",
    title: "Hogar Pro & Interiores",
    hook: "“Renueva tus espacios antes de fin de año con entrega inmediata en Punta Arenas.”",
    keyProducts: [
      "Muebles modulares Zanzini",
      "Pintura interior lavable",
      "Terminaciones y molduras",
      "Closets, armarios y cómodas"
    ],
    image: "/images/home-closet.png",
    link: "/tienda?category=muebles",
    ctaText: "Explorar Muebles Zanzini",
    tagline: "Entrega Inmediata en Magallanes",
    icon: <HomeIcon size={18} />
  },
  {
    id: 4,
    number: "04",
    categoryName: "Construcción Pesada & B2B",
    title: "Obra Gruesa & Ampliaciones",
    hook: "“Suministro continuo por pallets y despacho programado a obra en Magallanes.”",
    keyProducts: [
      "Cemento Comodoro CPP / CPN",
      "Aislación térmica extrema",
      "Planchas de yeso Knauf",
      "Fierro estriado y perfiles"
    ],
    image: "/images/home-construccion.png",
    link: "/tienda?category=construccion",
    ctaText: "Cotizar Obra Gruesa",
    tagline: "Despacho Directo en Pallets a Obra",
    icon: <Building2 size={18} />
  }
];

const AUTOPLAY_DURATION = 6500;

export default function NovemberProjectsBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const currentAxis = AXES[currentIndex];

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % AXES.length);
    setProgress(0);
    startTimeRef.current = Date.now();
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + AXES.length) % AXES.length);
    setProgress(0);
    startTimeRef.current = Date.now();
  }, []);

  const goToSlide = (idx: number) => {
    setCurrentIndex(idx);
    setProgress(0);
    startTimeRef.current = Date.now();
  };

  useEffect(() => {
    if (isPaused) {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      return;
    }

    startTimeRef.current = Date.now() - (progress / 100) * AUTOPLAY_DURATION;

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = Math.min(100, (elapsed / AUTOPLAY_DURATION) * 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        handleNext();
      } else {
        animationFrameRef.current = requestAnimationFrame(tick);
      }
    };

    animationFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isPaused, currentIndex, handleNext]);

  const whatsappMessage = encodeURIComponent(
    `Hola Comercial de la Patagonia, solicito asesoría técnica y cotización formal para el proyecto: ${currentAxis.title}`
  );
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsapp.replace(/[^0-9]/g, "")}?text=${whatsappMessage}`;

  return (
    <section
      className="november-hero-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Noviembre: Mes de Proyectos y Remodelaciones"
    >
      <style jsx>{`
        .november-hero-container {
          width: 100%;
          margin: 0 0 50px 0;
          padding: 0;
          position: relative;
          overflow: hidden;
        }

        /* 🟦 CONTENEDOR PRINCIPAL CON EL AZUL INSTITUCIONAL Y PLANO DE ARQUITECTO (ANCHO COMPLETO) */
        .banner-card {
          position: relative;
          width: 100%;
          border-radius: 0;
          background: #0E1F33; /* Azul Marino Oficial */
          border-top: 2px solid #2161A8; /* Azul Plano del Logo */
          border-bottom: 2px solid #2161A8;
          border-left: none;
          border-right: none;
          box-shadow: 0 25px 60px -15px rgba(14, 31, 51, 0.4);
          color: #FFFFFF;
        }

        .inner-content-wrapper {
          max-width: 1560px;
          margin: 0 auto;
          width: 100%;
          position: relative;
          z-index: 2;
        }

        /* 📐 CUADRÍCULA DE PLANO ARQUITECTÓNICO (HOMENAJE AL LOGO) */
        .blueprint-grid-overlay {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
          z-index: 1;
        }

        /* 🟡 GLOW AMARILLO SUTIL DEL LOGO */
        .ambient-accent {
          position: absolute;
          top: -120px;
          left: -100px;
          width: 450px;
          height: 450px;
          background: radial-gradient(circle, rgba(249, 195, 0, 0.22) 0%, transparent 70%);
          pointer-events: none;
          z-index: 1;
        }

        /* 🏷️ TOP BAR CORPORATIVA */
        .top-header {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 40px 14px 40px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.15);
          flex-wrap: wrap;
          gap: 16px;
        }

        .campaign-brand-badge {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: rgba(33, 97, 168, 0.45);
          border: 1.5px solid #7DB2EC;
          padding: 8px 20px;
          border-radius: 100px;
        }

        .logo-home-dot {
          width: 14px;
          height: 14px;
          background-color: #F9C300; /* Amarillo Logo */
          clip-path: polygon(50% 0%, 100% 40%, 100% 100%, 0% 100%, 0% 40%);
        }

        .campaign-title-label {
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .campaign-highlight-pill {
          color: #F9C300;
          font-weight: 900;
        }

        .arrow-nav-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .nav-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #183353;
          border: 1.5px solid #7DB2EC;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .nav-btn:hover {
          background: #F9C300;
          color: #0E1F33;
          border-color: #F9C300;
          transform: scale(1.08);
        }

        /* 🎭 MAIN BODY SPLIT-SCREEN (CONTENIDO + ASSET VISUAL) */
        .split-stage {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 40px;
          padding: 36px 40px;
          align-items: center;
          min-height: 470px;
        }

        .text-column {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .axis-indicator-row {
          display: inline-flex;
          align-items: center;
          gap: 12px;
        }

        .axis-number-tag {
          background: #F9C300;
          color: #0E1F33;
          font-size: 12px;
          font-weight: 900;
          padding: 5px 12px;
          border-radius: 6px;
          letter-spacing: 0.1em;
        }

        .axis-category-name {
          color: #FFFFFF;
          font-size: 13px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .axis-category-name :global(svg) {
          color: #F9C300;
        }

        .main-axis-title {
          font-size: clamp(2.3rem, 4.5vw, 3.8rem);
          font-weight: 950;
          text-transform: uppercase;
          line-height: 1.02;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          margin: 0;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
        }

        .quote-hook-wrapper {
          background: rgba(249, 195, 0, 0.12);
          border: 1px solid rgba(249, 195, 0, 0.35);
          border-left: 5px solid #F9C300;
          padding: 16px 22px;
          border-radius: 4px 12px 12px 4px;
        }

        .quote-hook-text {
          font-size: clamp(1.15rem, 2vw, 1.4rem);
          font-weight: 800;
          font-style: italic;
          color: #FFFFFF;
          line-height: 1.45;
          margin: 0;
        }

        /* 📦 PRODUCTOS CLAVE */
        .key-products-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .key-products-title {
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .key-products-title::before {
          content: "";
          display: inline-block;
          width: 8px;
          height: 8px;
          background: #F9C300;
          border-radius: 2px;
        }

        .chips-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .product-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #183353;
          border: 1.5px solid rgba(125, 178, 236, 0.4);
          color: #FFFFFF;
          font-size: 13px;
          font-weight: 700;
          padding: 8px 16px;
          border-radius: 8px;
        }

        .chip-yellow-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #F9C300;
          box-shadow: 0 0 8px rgba(249, 195, 0, 0.7);
        }

        /* 🟡 BOTONES DE ACCIÓN (CTA PRINCIPAL EN AMARILLO BRANDING) */
        .actions-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 10px;
        }

        .primary-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background-color: #F9C300; /* Amarillo Oficial */
          color: #0E1F33 !important; /* Texto Azul Marino Súper Oscuro */
          font-size: 13px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          padding: 18px 34px;
          border-radius: 100px;
          text-decoration: none;
          box-shadow: 0 10px 25px rgba(249, 195, 0, 0.45);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .primary-cta-btn:hover {
          background-color: #FFD21E;
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 14px 35px rgba(249, 195, 0, 0.6);
        }

        .secondary-whatsapp-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          color: #FFFFFF;
          border: 1.5px solid #2161A8;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 16px 28px;
          border-radius: 100px;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .secondary-whatsapp-btn:hover {
          background: rgba(33, 97, 168, 0.35);
          border-color: #F9C300;
          color: #F9C300;
          transform: translateY(-2px);
        }

        /* 🖼️ ASSET VISUAL PROTAGONISTA (COLUMNA DERECHA) */
        .visual-column {
          position: relative;
          width: 100%;
          height: 440px;
          border-radius: 20px;
          overflow: hidden;
          border: 2px solid #2161A8;
          background: #152B44;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
        }

        .asset-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .visual-tag-badge {
          position: absolute;
          bottom: 18px;
          left: 18px;
          right: 18px;
          background: rgba(14, 31, 51, 0.94);
          backdrop-filter: blur(10px);
          border: 1.5px solid #2161A8;
          padding: 14px 20px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #FFFFFF;
        }

        .visual-tag-title {
          font-size: 13px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #F9C300;
        }

        .visual-tag-sub {
          font-size: 12px;
          font-weight: 700;
          color: #A0C4EA;
        }

        /* 🔘 BARRA DE NAVEGACIÓN INFERIOR DE 4 EJES (ANCHO COMPLETO) */
        .bottom-tabs-wrapper {
          position: relative;
          z-index: 2;
          width: 100%;
          background: #060D17;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }

        .bottom-tabs-grid {
          max-width: 1560px;
          margin: 0 auto;
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          padding: 20px 40px 28px 40px;
        }

        .axis-selector-tab {
          background: transparent;
          border: 1px solid transparent;
          text-align: left;
          padding: 14px;
          border-radius: 12px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .axis-selector-tab:hover {
          background: rgba(255, 255, 255, 0.06);
        }

        .axis-selector-tab.active {
          background: rgba(33, 97, 168, 0.4);
          border-color: #F9C300;
        }

        .tab-progress-track {
          width: 100%;
          height: 4px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
          overflow: hidden;
        }

        .tab-progress-bar {
          height: 100%;
          background: #F9C300;
          box-shadow: 0 0 10px #F9C300;
          transition: width 0.1s linear;
        }

        .tab-headline {
          font-size: 13px;
          font-weight: 900;
          text-transform: uppercase;
          color: #FFFFFF;
          letter-spacing: 0.06em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .axis-selector-tab.active .tab-headline {
          color: #F9C300;
        }

        .tab-subtitle {
          font-size: 11px;
          font-weight: 700;
          color: #E2E8F0;
        }

        .axis-selector-tab.active .tab-subtitle {
          color: #FFFFFF;
        }

        @media (max-width: 1024px) {
          .split-stage {
            grid-template-columns: 1fr;
            padding: 30px 24px;
          }
          .visual-column {
            height: 300px;
          }
          .top-header {
            padding: 20px 24px;
          }
          .bottom-tabs-grid {
            grid-template-columns: repeat(2, 1fr);
            padding: 16px 20px 24px 20px;
          }
        }

        @media (max-width: 640px) {
          .bottom-tabs-grid {
            grid-template-columns: 1fr;
          }
          .actions-group {
            flex-direction: column;
            align-items: stretch;
          }
          .primary-cta-btn, .secondary-whatsapp-btn {
            justify-content: center;
          }
        }
      `}</style>

      <div className="banner-card">
        {/* Grilla técnica y acento de luz */}
        <div className="blueprint-grid-overlay" />
        <div className="ambient-accent" />

        <div className="inner-content-wrapper">
          {/* 🏷️ TOP HEADER CORPORATIVO */}
          <div className="top-header">
            <div className="campaign-brand-badge">
              <span className="logo-home-dot" />
              <span className="campaign-title-label">
                Comercial de la Patagonia · <span className="campaign-highlight-pill">Mes de Proyectos y Remodelaciones</span>
              </span>
            </div>

            <div className="arrow-nav-group">
              <button
                type="button"
                onClick={handlePrev}
                className="nav-btn"
                aria-label="Proyecto anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="nav-btn"
                aria-label="Siguiente proyecto"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* 🎭 STAGE SPLIT (TEXTO + ASSET VISUAL) */}
          <div className="split-stage">
            {/* Columna de Texto */}
            <div className="text-column">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentAxis.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  style={{ display: "flex", flexDirection: "column", gap: "18px" }}
                >
                  <div className="axis-indicator-row">
                    <span className="axis-number-tag">PROYECTO {currentAxis.number}</span>
                    <span className="axis-category-name">
                      {currentAxis.icon}
                      {currentAxis.categoryName}
                    </span>
                  </div>

                  <h2 className="main-axis-title">
                    {currentAxis.title}
                  </h2>

                  <div className="quote-hook-wrapper">
                    <blockquote className="quote-hook-text">
                      {currentAxis.hook}
                    </blockquote>
                  </div>

                  <div className="key-products-container">
                    <span className="key-products-title">PRODUCTOS CLAVE DESTACADOS:</span>
                    <div className="chips-list">
                      {currentAxis.keyProducts.map((prod, idx) => (
                        <span key={idx} className="product-chip">
                          <span className="chip-yellow-bullet" />
                          <span>{prod}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="actions-group">
                    <Link href={currentAxis.link} className="primary-cta-btn">
                      <span>{currentAxis.ctaText}</span>
                      <ArrowRight size={18} />
                    </Link>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-whatsapp-btn"
                    >
                      <MessageSquare size={16} />
                      <span>Cotizar este Proyecto</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Columna Visual: Asset en Primer Plano */}
            <div className="visual-column">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentAxis.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ width: "100%", height: "100%", position: "relative" }}
                >
                  <img
                    src={currentAxis.image}
                    alt={currentAxis.title}
                    className="asset-image"
                  />

                  <div className="visual-tag-badge">
                    <div>
                      <div className="visual-tag-title">{currentAxis.title}</div>
                      <div className="visual-tag-sub">{currentAxis.tagline}</div>
                    </div>
                    <CheckCircle2 size={20} color="#F9C300" />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 🔘 SELECTOR DE LOS 4 EJES (BARRA INFERIOR DE ANCHO COMPLETO) */}
        <div className="bottom-tabs-wrapper">
          <div className="bottom-tabs-grid">
            {AXES.map((axis, idx) => {
              const isActive = idx === currentIndex;
              const fillWidth = isActive ? `${progress}%` : idx < currentIndex ? "100%" : "0%";

              return (
                <button
                  key={axis.id}
                  type="button"
                  className={`axis-selector-tab ${isActive ? "active" : ""}`}
                  onClick={() => goToSlide(idx)}
                >
                  <div className="tab-progress-track">
                    <div
                      className="tab-progress-bar"
                      style={{
                        width: fillWidth,
                        backgroundColor: isActive ? "#F9C300" : "rgba(255, 255, 255, 0.25)"
                      }}
                    />
                  </div>
                  <span className="tab-headline">
                    {axis.number}. {axis.title}
                  </span>
                  <span className="tab-subtitle">
                    {axis.categoryName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
