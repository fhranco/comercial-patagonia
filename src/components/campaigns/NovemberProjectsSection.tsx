"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Bath, Home as HomeIcon, Building2, LayoutGrid, CheckCircle2 } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import { Product } from "@/types/woocommerce";

interface NovemberProjectsSectionProps {
  products: Product[];
  onQuickView?: (product: Product) => void;
}

type TabKey = "todos" | "quincho" | "bano_cocina" | "hogar_pro" | "obra_gruesa";

interface TabDefinition {
  key: TabKey;
  label: string;
  badge: string;
  icon: React.ReactNode;
  matches: (product: Product) => boolean;
}

export default function NovemberProjectsSection({ products, onQuickView }: NovemberProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("todos");

  const tabs: TabDefinition[] = useMemo(
    () => [
      {
        key: "todos",
        label: "Todos los Proyectos",
        badge: "Catálogo Completo",
        icon: <LayoutGrid size={14} />,
        matches: () => true,
      },
      {
        key: "quincho",
        label: "1. Especial Quincho Austral",
        badge: "Exteriores & Patio",
        icon: <Flame size={14} />,
        matches: (p) =>
          p.categories?.some((c) => {
            const s = c.slug?.toLowerCase() || "";
            return (
              s.includes("fogon") ||
              s.includes("ceramica") ||
              s.includes("adoquin") ||
              s.includes("construccion")
            );
          }) || false,
      },
      {
        key: "bano_cocina",
        label: "2. Renovación Baño & Cocina",
        badge: "Pisos & Sanitarios",
        icon: <Bath size={14} />,
        matches: (p) =>
          p.categories?.some((c) => {
            const s = c.slug?.toLowerCase() || "";
            return (
              s.includes("ceramica") ||
              s.includes("piso") ||
              s.includes("cocina") ||
              s.includes("griferia") ||
              s.includes("lourdes") ||
              s.includes("cristofoletti")
            );
          }) || false,
      },
      {
        key: "hogar_pro",
        label: "3. Hogar Pro & Interiores",
        badge: "Línea Zanzini & Confort",
        icon: <HomeIcon size={14} />,
        matches: (p) =>
          p.categories?.some((c) => {
            const s = c.slug?.toLowerCase() || "";
            return (
              s.includes("mueble") ||
              s.includes("zanzini") ||
              s.includes("armario") ||
              s.includes("comoda") ||
              s.includes("ropero") ||
              s.includes("pintura") ||
              s.includes("barniz")
            );
          }) || false,
      },
      {
        key: "obra_gruesa",
        label: "4. Obra Gruesa & B2B",
        badge: "Estructuras & Pallets",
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
      id="november-projects-section"
      className="november-section-wrapper"
      aria-label="Selección técnica para proyectos y remodelaciones"
    >
      <style jsx>{`
        .november-section-wrapper {
          padding: 80px 5%;
          background: #FAFAFA;
          border-top: 1px solid #EEEEEE;
          border-bottom: 1px solid #EEEEEE;
          position: relative;
        }

        .section-container {
          max-width: 1400px;
          margin: 0 auto;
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
          color: #2161A8;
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
          color: var(--brand-navy, #0A192F);
          margin: 0;
        }

        .section-title span {
          color: var(--primary-gold, #D4AF37);
        }

        .section-subtitle {
          font-size: 1rem;
          color: #555555;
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
          color: #4A5568;
        }

        .tab-btn:hover {
          border-color: #2161A8;
          color: #2161A8;
          transform: translateY(-1px);
        }

        .tab-btn.active {
          background: #F9C300;
          color: #0E1F33;
          border-color: #F9C300;
          box-shadow: 0 4px 14px rgba(249, 195, 0, 0.3);
        }

        .tab-btn.active :global(svg) {
          color: #0E1F33;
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

        .quality-guarantee svg {
          color: #2161A8;
        }

        .full-catalog-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--brand-navy, #0A192F);
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 8px;
          border: 1px solid var(--brand-navy, #0A192F);
          transition: all 0.3s ease;
        }

        .full-catalog-link:hover {
          background: var(--brand-navy, #0A192F);
          color: #FFFFFF;
        }
      `}</style>

      <div className="section-container">
        <div className="section-header">
          <div className="header-top">
            <div>
              <div className="badge-tag">
                <CheckCircle2 size={14} />
                <span>Curatoría de Obra · Magallanes</span>
              </div>
              <h2 className="section-title">
                Materiales Esenciales <span>por Eje de Proyecto.</span>
              </h2>
            </div>

            <Link href="/tienda" className="full-catalog-link">
              <span>Ir a Catálogo Completo</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <p className="section-subtitle">
            Selección técnica clasificada por tipo de intervención: desde quinchos y remodelación de baños,
            hasta línea modular para el hogar y abastecimiento continuo de obra gruesa.
          </p>
        </div>

        {/* 🔘 PESTAÑAS / TABS DE LOS 4 EJES DE REMODELACIÓN */}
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
            <CheckCircle2 size={16} />
            <span>Materiales con stock real y entrega en obra para Punta Arenas y provincias australes.</span>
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
