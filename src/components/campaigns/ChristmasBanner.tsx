"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Flame,
  Gift,
  Sparkles,
  Building2,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/constants";
import ChristmasFairyLights from "./ChristmasFairyLights";
import { triggerFestiveSparkle } from "./ChristmasDecorations";

interface ChristmasProjectSlide {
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

const CHRISTMAS_PROJECTS: ChristmasProjectSlide[] = [
  {
    id: 1,
    number: "01",
    categoryName: "Encuentro & Nochebuena",
    title: "Quincho & Fogón Navideño",
    hook: "“Prepara el quincho y el fogón para reunir a toda la familia estas fiestas.”",
    keyProducts: [
      "Fogones y parrillas de temporada",
      "Cerámicos de alto tráfico",
      "Adhesivos para clima austral",
      "Iluminación y techumbre",
    ],
    image: "/images/home-quincho.png",
    link: "/tienda?category=fogones-y-parrillas",
    ctaText: "Ver Especial Quincho",
    tagline: "Calidez Austral para las Fiestas",
    icon: <Flame size={17} />,
  },
  {
    id: 2,
    number: "02",
    categoryName: "Regalos de Hogar & Zanzini",
    title: "Mobiliario & Diseño Zanzini",
    hook: "“Regala y renueva tu hogar con muebles modulares de entrega inmediata en Punta Arenas.”",
    keyProducts: [
      "Línea de muebles Zanzini",
      "Cómodas, roperos y closets",
      "Veladores y muebles de cocina",
      "Terminaciones y pintura interior",
    ],
    image: "/images/home-closet.png",
    link: "/tienda?category=muebles",
    ctaText: "Explorar Línea Zanzini",
    tagline: "Entrega Inmediata en Punta Arenas",
    icon: <Gift size={17} />,
  },
  {
    id: 3,
    number: "03",
    categoryName: "Anfitriones de Diciembre",
    title: "Cocina & Espacios de Fiesta",
    hook: "“Deja tu cocina, baño y pisos listos para recibir a los tuyos esta Navidad.”",
    keyProducts: [
      "Porcelanatos y cerámicos de muro",
      "Grifería técnica",
      "Pisos flotantes y terminaciones",
      "Muebles auxiliares de cocina",
    ],
    image: "/images/home-cocina.png",
    link: "/tienda?category=cocina",
    ctaText: "Ver Cocina & Pisos",
    tagline: "Cubicación Exacta con Calculadora",
    icon: <Sparkles size={17} />,
  },
  {
    id: 4,
    number: "04",
    categoryName: "Cierre de Año & B2B",
    title: "Obras & Proyectos Fin de Año",
    hook: "“Asegura el stock y despacho programado a obra en Magallanes antes de fin de año.”",
    keyProducts: [
      "Cemento Comodoro CPP / CPN",
      "Aislación térmica extrema",
      "Planchas estructurales Knauf",
      "Fierro y perfiles",
    ],
    image: "/images/home-construccion.png",
    link: "/tienda?category=construccion",
    ctaText: "Cotizar Abastecimiento",
    tagline: "Despacho Programado en Magallanes",
    icon: <Building2 size={17} />,
  },
];

const AUTOPLAY_DURATION = 6500;

export default function ChristmasBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const currentProject = CHRISTMAS_PROJECTS[currentIndex];

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % CHRISTMAS_PROJECTS.length);
    setProgress(0);
    startTimeRef.current = Date.now();
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + CHRISTMAS_PROJECTS.length) % CHRISTMAS_PROJECTS.length);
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
    `Hola Comercial de la Patagonia, felices fiestas. Solicito asesoría y cotización para: ${currentProject.title}`
  );
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsapp.replace(/[^0-9]/g, "")}?text=${whatsappMessage}`;

  return (
    <section
      className="christmas-luxury-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Navidad Austral 2026 — Comercial de la Patagonia"
    >
      <style jsx>{`
        .christmas-luxury-container {
          width: 100%;
          margin: 0 0 50px 0;
          padding: 0;
          position: relative;
          overflow: hidden;
        }

        /* ✨ CONTENEDOR PREMIUM EN AZUL NOCHE SÓLIDO (#0B1320) + DORADO CHAMPAGNE (#D4AF37) */
        .banner-card {
          position: relative;
          width: 100%;
          background-color: #0B1320;
          border-top: 2px solid #D4AF37;
          border-bottom: 2px solid #D4AF37;
          box-shadow: 0 25px 60px -15px rgba(11, 19, 32, 0.55);
          color: #FFFFFF;
          overflow: hidden;
        }

        /* 📸 ASSETS FOTORREALISTAS DE ESTUDIO FUNDIDOS SOBRE #0B1320 */
        .studio-poinsettia-bg {
          position: absolute;
          top: 26px;
          left: -18px;
          width: 230px;
          height: 230px;
          object-fit: contain;
          mix-blend-mode: lighten;
          opacity: 0.92;
          pointer-events: none;
          z-index: 1;
        }

        .studio-baubles-bg {
          position: absolute;
          top: 16px;
          right: 14px;
          width: 210px;
          height: 210px;
          object-fit: contain;
          mix-blend-mode: lighten;
          opacity: 0.92;
          pointer-events: none;
          z-index: 1;
        }

        .inner-content-wrapper {
          max-width: 1560px;
          margin: 0 auto;
          width: 100%;
          position: relative;
          z-index: 3;
        }

        /* 🏷️ TOP HEADER EDITORIAL */
        .top-header {
          position: relative;
          z-index: 4;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 40px 14px 40px;
          border-bottom: 1px solid rgba(212, 175, 55, 0.22);
          flex-wrap: wrap;
          gap: 16px;
        }

        .campaign-brand-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background-color: #7C1D26;
          border: 1.5px solid #D4AF37;
          padding: 8px 22px;
          border-radius: 100px;
          margin-left: 160px;
        }

        .campaign-title-label {
          color: #FFFFFF;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .campaign-highlight-pill {
          color: #F3E5AB;
          font-weight: 900;
        }

        .arrow-nav-group {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-right: 170px;
        }

        .nav-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #131E30;
          border: 1.5px solid #D4AF37;
          color: #F3E5AB;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .nav-btn:hover {
          background-color: #D4AF37;
          color: #0B1320;
          transform: scale(1.06);
        }

        /* 🎭 STAGE SPLIT-SCREEN */
        .split-stage {
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 44px;
          padding: 40px 40px 48px 40px;
          align-items: center;
          min-height: 470px;
        }

        .text-column {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding-left: 36px;
        }

        .project-indicator-row {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .project-number-tag {
          background-color: #D4AF37;
          color: #0B1320;
          font-size: 11px;
          font-weight: 900;
          padding: 5px 14px;
          border-radius: 4px;
          letter-spacing: 0.14em;
        }

        .project-category-name {
          color: #F3E5AB;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .main-project-title {
          font-size: clamp(2.3rem, 4.5vw, 3.8rem);
          font-weight: 950;
          text-transform: uppercase;
          line-height: 1.02;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          margin: 0;
        }

        .quote-hook-wrapper {
          background-color: #121D2F;
          border: 1px solid rgba(212, 175, 55, 0.35);
          border-left: 4px solid #D4AF37;
          padding: 16px 22px;
          border-radius: 4px 12px 12px 4px;
        }

        .quote-hook-text {
          font-size: clamp(1.1rem, 1.9vw, 1.35rem);
          font-weight: 700;
          font-style: italic;
          color: #F8F6F0;
          line-height: 1.45;
          margin: 0;
        }

        /* 🎁 PRODUCTOS CLAVE */
        .key-products-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .key-products-title {
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: #D4AF37;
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
          background-color: #F8F6F0;
          border: 1.5px solid #D4AF37;
          color: #0B1320;
          font-size: 13px;
          font-weight: 800;
          padding: 8px 16px;
          border-radius: 6px;
        }

        .chip-gold-bullet {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #7C1D26;
        }

        /* 🟡 BOTONES DE ACCIÓN PREMIUM */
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
          background-color: #D4AF37;
          color: #0B1320 !important;
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          padding: 18px 34px;
          border-radius: 100px;
          text-decoration: none;
          box-shadow: 0 10px 28px rgba(212, 175, 55, 0.35);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .primary-cta-btn:hover {
          background-color: #E5C158;
          transform: translateY(-2px);
        }

        .secondary-whatsapp-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background-color: #7C1D26;
          color: #FFFFFF !important;
          border: 1.5px solid #D4AF37;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          padding: 16px 28px;
          border-radius: 100px;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .secondary-whatsapp-btn:hover {
          background-color: #96242F;
          transform: translateY(-2px);
        }

        /* 🖼️ ASSET VISUAL + RETRATO EDITORIAL DE SANTA CLAUS */
        .visual-column {
          position: relative;
          width: 100%;
          height: 440px;
        }

        .visual-frame {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 20px;
          overflow: hidden;
          border: 2px solid #D4AF37;
          background-color: #121D2F;
          box-shadow: 0 24px 55px rgba(0, 0, 0, 0.5);
        }

        .asset-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .santa-medallion {
          position: absolute;
          top: -22px;
          right: -14px;
          width: 112px;
          height: 112px;
          border-radius: 50%;
          overflow: hidden;
          border: 2.5px solid #D4AF37;
          background-color: #0B1320;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55);
          z-index: 6;
          pointer-events: none;
        }

        .santa-medallion img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .festive-corner-ribbon {
          position: absolute;
          top: 16px;
          left: 16px;
          background-color: #7C1D26;
          border: 1.5px solid #D4AF37;
          color: #F3E5AB;
          padding: 7px 16px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          z-index: 3;
        }

        .visual-tag-badge {
          position: absolute;
          bottom: 18px;
          left: 18px;
          right: 18px;
          background-color: #0B1320;
          border: 1.5px solid #D4AF37;
          padding: 14px 20px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #FFFFFF;
          z-index: 4;
        }

        .visual-tag-title {
          font-size: 13px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #D4AF37;
        }

        .visual-tag-sub {
          font-size: 12px;
          font-weight: 600;
          color: #E2E8F0;
        }

        /* 🔘 BARRA DE NAVEGACIÓN INFERIOR EN AZUL NOCHE PROFUNDO SÓLIDO */
        .bottom-tabs-wrapper {
          position: relative;
          z-index: 3;
          width: 100%;
          background-color: #070C15;
          border-top: 1.5px solid rgba(212, 175, 55, 0.35);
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

        .project-selector-tab {
          background-color: transparent;
          border: 1px solid transparent;
          text-align: left;
          padding: 14px;
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .project-selector-tab:hover {
          background-color: #121D2F;
        }

        .project-selector-tab.active {
          background-color: #7C1D26;
          border-color: #D4AF37;
        }

        .tab-progress-track {
          width: 100%;
          height: 3px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          overflow: hidden;
        }

        .tab-progress-bar {
          height: 100%;
          background-color: #D4AF37;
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

        .project-selector-tab.active .tab-headline {
          color: #F3E5AB;
        }

        .tab-subtitle {
          font-size: 11px;
          font-weight: 600;
          color: #CBD5E1;
        }

        .project-selector-tab.active .tab-subtitle {
          color: #FFFFFF;
        }

        @media (max-width: 1200px) {
          .campaign-brand-badge {
            margin-left: 0;
          }
          .arrow-nav-group {
            margin-right: 0;
          }
          .studio-poinsettia-bg,
          .studio-baubles-bg {
            opacity: 0.45;
            width: 150px;
            height: 150px;
          }
          .text-column {
            padding-left: 0;
          }
        }

        @media (max-width: 1024px) {
          .split-stage {
            grid-template-columns: 1fr;
            padding: 30px 24px;
          }
          .visual-column {
            height: 320px;
          }
          .top-header {
            padding: 18px 24px;
          }
          .bottom-tabs-grid {
            grid-template-columns: repeat(2, 1fr);
            padding: 16px 20px 24px 20px;
          }
          .santa-medallion {
            width: 88px;
            height: 88px;
            top: -16px;
            right: -6px;
          }
        }

        @media (max-width: 768px) {
          .studio-poinsettia-bg,
          .studio-baubles-bg {
            display: none;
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
          .primary-cta-btn,
          .secondary-whatsapp-btn {
            justify-content: center;
          }
        }
      `}</style>

      <div className="banner-card">
        {/* 💡 LUCES CÁLIDAS DE LUJO EN DORADO CHAMPAGNE */}
        <ChristmasFairyLights bulbCount={26} />

        {/* 📸 FLOR NAVIDEÑA (POINSETTIA) Y ESFERAS DORADAS FOTORREALISTAS */}
        <img
          src="/images/christmas/poinsettia-gold.jpg"
          alt=""
          aria-hidden="true"
          className="studio-poinsettia-bg"
        />
        <img
          src="/images/christmas/gold-baubles.jpg"
          alt=""
          aria-hidden="true"
          className="studio-baubles-bg"
        />

        <div className="inner-content-wrapper">
          {/* 🏷️ TOP HEADER EDITORIAL */}
          <div className="top-header">
            <div className="campaign-brand-badge">
              <Sparkles size={14} color="#D4AF37" />
              <span className="campaign-title-label">
                Navidad Austral 2026 ·{" "}
                <span className="campaign-highlight-pill">Comercial de la Patagonia</span>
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

          {/* 🎭 STAGE SPLIT */}
          <div className="split-stage">
            <div className="text-column">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  style={{ display: "flex", flexDirection: "column", gap: "18px" }}
                >
                  <div className="project-indicator-row">
                    <span className="project-number-tag">PROYECTO {currentProject.number}</span>
                    <span className="project-category-name">
                      {currentProject.icon}
                      {currentProject.categoryName}
                    </span>
                  </div>

                  <h2 className="main-project-title">{currentProject.title}</h2>

                  <div className="quote-hook-wrapper">
                    <blockquote className="quote-hook-text">{currentProject.hook}</blockquote>
                  </div>

                  <div className="key-products-container">
                    <span className="key-products-title">SELECCIÓN DE TEMPORADA NAVIDEÑA:</span>
                    <div className="chips-list">
                      {currentProject.keyProducts.map((prod, idx) => (
                        <span key={idx} className="product-chip">
                          <span className="chip-gold-bullet" />
                          <span>{prod}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="actions-group">
                    <Link
                      href={currentProject.link}
                      className="primary-cta-btn"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        triggerFestiveSparkle(
                          (rect.left + rect.width / 2) / window.innerWidth,
                          (rect.top + rect.height / 2) / window.innerHeight
                        );
                      }}
                    >
                      <span>{currentProject.ctaText}</span>
                      <ArrowRight size={18} />
                    </Link>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-whatsapp-btn"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        triggerFestiveSparkle(
                          (rect.left + rect.width / 2) / window.innerWidth,
                          (rect.top + rect.height / 2) / window.innerHeight
                        );
                      }}
                    >
                      <MessageSquare size={16} />
                      <span>Cotizar para estas Fiestas</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Columna Visual + Medallón Editorial Campana de Navidad */}
            <div className="visual-column">
              <div className="santa-medallion" aria-hidden="true">
                <img src="/images/christmas/christmas-bell.jpg" alt="Campana de Navidad Austral" />
              </div>

              <div className="visual-frame">
                <div className="festive-corner-ribbon">
                  <Sparkles size={13} color="#D4AF37" />
                  <span>Edición Navidad</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProject.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ width: "100%", height: "100%", position: "relative" }}
                  >
                    <img
                      src={currentProject.image}
                      alt={currentProject.title}
                      className="asset-image"
                    />

                    <div className="visual-tag-badge">
                      <div>
                        <div className="visual-tag-title">{currentProject.title}</div>
                        <div className="visual-tag-sub">{currentProject.tagline}</div>
                      </div>
                      <CheckCircle2 size={20} color="#D4AF37" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* 🔘 SELECTOR DE LOS 4 PROYECTOS NAVIDEÑOS */}
        <div className="bottom-tabs-wrapper">
          <div className="bottom-tabs-grid">
            {CHRISTMAS_PROJECTS.map((project, idx) => {
              const isActive = idx === currentIndex;
              const fillWidth = isActive ? `${progress}%` : idx < currentIndex ? "100%" : "0%";

              return (
                <button
                  key={project.id}
                  type="button"
                  className={`project-selector-tab ${isActive ? "active" : ""}`}
                  onClick={() => goToSlide(idx)}
                >
                  <div className="tab-progress-track">
                    <div
                      className="tab-progress-bar"
                      style={{
                        width: fillWidth,
                        backgroundColor: isActive ? "#D4AF37" : "rgba(255, 255, 255, 0.25)",
                      }}
                    />
                  </div>
                  <span className="tab-headline">
                    {project.number}. {project.title}
                  </span>
                  <span className="tab-subtitle">{project.categoryName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
