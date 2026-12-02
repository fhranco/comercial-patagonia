"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Gift,
  Sparkles,
  Building2,
  LayoutGrid,
  CheckCircle2,
} from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import { Product } from "@/types/woocommerce";
import ChristmasFairyLights from "./ChristmasFairyLights";

interface ChristmasFeaturedSectionProps {
  products: Product[];
  onQuickView?: (product: Product) => void;
}

type TabKey = "todos" | "quincho" | "zanzini" | "cocina" | "obras";

interface TabDefinition {
  key: TabKey;
  label: string;
  icon: React.ReactNode;
  matches: (product: Product) => boolean;
}

export default function ChristmasFeaturedSection({
  products,
  onQuickView,
}: ChristmasFeaturedSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("todos");

  const tabs: TabDefinition[] = useMemo(
    () => [
      {
        key: "todos",
        label: "Selección Navideña",
        icon: <LayoutGrid size={14} />,
        matches: () => true,
      },
      {
        key: "quincho",
        label: "1. Quincho & Fogón",
        icon: <Flame size={14} />,
        matches: (p) =>
          p.categories?.some((c) => {
            const s = c.slug?.toLowerCase() || "";
            return (
              s.includes("fogon") ||
              s.includes("ceramica") ||
              s.includes("adoquin") ||
              s.includes("parrilla")
            );
          }) || false,
      },
      {
        key: "zanzini",
        label: "2. Regalos Hogar & Zanzini",
        icon: <Gift size={14} />,
        matches: (p) =>
          p.categories?.some((c) => {
            const s = c.slug?.toLowerCase() || "";
            return (
              s.includes("mueble") ||
              s.includes("zanzini") ||
              s.includes("armario") ||
              s.includes("comoda") ||
              s.includes("ropero") ||
              s.includes("velador")
            );
          }) || false,
      },
      {
        key: "cocina",
        label: "3. Cocina & Espacios",
        icon: <Sparkles size={14} />,
        matches: (p) =>
          p.categories?.some((c) => {
            const s = c.slug?.toLowerCase() || "";
            return (
              s.includes("cocina") ||
              s.includes("piso") ||
              s.includes("griferia") ||
              s.includes("lourdes") ||
              s.includes("cristofoletti")
            );
          }) || false,
      },
      {
        key: "obras",
        label: "4. Obras Fin de Año",
        icon: <Building2 size={14} />,
        matches: (p) =>
          p.categories?.some((c) => {
            const s = c.slug?.toLowerCase() || "";
            return (
              s.includes("comodoro") ||
              s.includes("construccion") ||
              s.includes("planchas") ||
              s.includes("aislacion") ||
              s.includes("knauf") ||
              s.includes("yeso")
            );
          }) || false,
      },
    ],
    []
  );

  const filteredProducts = useMemo(() => {
    if (!products || products.length === 0) return [];
    const activeDef = tabs.find((t) => t.key === activeTab);
    const pool = activeTab === "todos" ? products : products.filter((p) => activeDef?.matches(p));
    if (pool.length === 0) return products.slice(0, 8);
    return pool.slice(0, 8);
  }, [products, activeTab, tabs]);

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section
      id="christmas-featured-section"
      className="christmas-section-wrapper"
      aria-label="Selección navideña para el hogar y tus proyectos"
    >
      <style jsx>{`
        .christmas-section-wrapper {
          padding: 0 0 80px 0;
          background-color: #FFFFFF;
          border-top: 2px solid #D4AF37;
          border-bottom: 1px solid #E5E7EB;
          position: relative;
        }

        .section-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 50px 5% 0 5%;
        }

        .section-header {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 35px;
        }

        .header-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 20px;
        }

        .badge-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #7C1D26;
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.25em;
        }

        .section-title {
          font-size: clamp(2rem, 4.5vw, 3.2rem);
          font-weight: 900;
          text-transform: uppercase;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: #0B1320;
          margin: 0;
        }

        .section-title span {
          color: #B89128;
        }

        .wreath-studio-img {
          width: 96px;
          height: 96px;
          object-fit: contain;
          mix-blend-mode: multiply;
          flex-shrink: 0;
        }

        .section-subtitle {
          font-size: 1rem;
          color: #4A5568;
          line-height: 1.6;
          max-width: 720px;
          margin: 0;
        }

        /* 🔘 TABS FILTROS */
        .tabs-container {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 12px;
          margin-bottom: 35px;
          scrollbar-width: thin;
        }

        .tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.25s ease;
          border: 1px solid #E2E8F0;
          background: #FFFFFF;
          color: #0E1F33;
        }

        .tab-btn:hover {
          border-color: #D4AF37;
          color: #7C1D26;
          transform: translateY(-1px);
        }

        .tab-btn.active {
          background-color: #0B1320;
          color: #F3E5AB;
          border-color: #D4AF37;
          box-shadow: 0 4px 14px rgba(11, 19, 32, 0.2);
        }

        .tab-btn.active :global(svg) {
          color: #D4AF37;
        }

        /* 📦 GRID DE PRODUCTOS */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        @media (max-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 768px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }

        @media (max-width: 480px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
        }

        /* 🚀 FOOTER CTA */
        .section-footer {
          margin-top: 50px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          padding-top: 30px;
          border-top: 1px solid #E2E8F0;
        }

        .quality-guarantee {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 600;
          color: #4A5568;
        }

        .quality-guarantee :global(svg) {
          color: #D4AF37;
        }

        .full-catalog-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--brand-navy, #0E1F33);
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 8px;
          border: 1.5px solid var(--brand-navy, #0E1F33);
          transition: all 0.3s ease;
        }

        .full-catalog-link:hover {
          background: var(--brand-navy, #0E1F33);
          color: #FFFFFF;
        }
      `}</style>

      {/* 💡 LUCES CÁLIDAS DORADAS EN EL BORDE SUPERIOR */}
      <ChristmasFairyLights bulbCount={24} />

      <div className="section-container">
        <div className="section-header">
          <div className="header-top">
            <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
              <img
                src="/images/christmas/wreath-white.jpg"
                alt="Corona de Navidad Austral"
                className="wreath-studio-img"
              />
              <div>
                <div className="badge-tag">
                  <Sparkles size={14} color="#D4AF37" />
                  <span>Especial Diciembre · Navidad Austral</span>
                </div>
                <h2 className="section-title">
                  Selección Festiva <span>para tu Hogar y Obra.</span>
                </h2>
              </div>
            </div>

            <Link href="/tienda" className="full-catalog-link">
              <span>Ir a Catálogo Completo</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <p className="section-subtitle">
            Prepara tu casa, quincho y proyectos para celebrar en familia. Stock disponible en Punta Arenas
            con despacho programado para toda la Región de Magallanes.
          </p>
        </div>

        {/* 🔘 PESTAÑAS DE PROYECTOS NAVIDEÑOS */}
        <div className="tabs-container">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tab-btn ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* 📦 GRID DE PRODUCTOS REALES */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id || product.slug}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        {/* 🚀 FOOTER DE SECCIÓN */}
        <div className="section-footer">
          <div className="quality-guarantee">
            <CheckCircle2 size={18} />
            <span>Felices fiestas junto a Comercial de la Patagonia · Tradición en Magallanes desde 1978.</span>
          </div>

          <Link href="/tienda" className="full-catalog-link">
            <span>Explorar Todas las Categorías</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
