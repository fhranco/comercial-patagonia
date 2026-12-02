"use client";

import React from "react";
import styles from "../../app/page.module.css";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRouter } from "next/navigation";
import Navigation from "./Navigation";
import HeroSpectacular from "./HeroComodoro";
import CategoryBento from "../shop/CategoryBento";
import TrustBar from "./TrustBar";
import FeaturedCarousel from "../shop/FeaturedCarousel";
import CyberMarquee from "./CyberMarquee";
import JuneMarquee from "./JuneMarquee";
import JuneSpecialBanner from "./JuneSpecialBanner";
import XylazelShowcase from "./XylazelShowcase";
import FurnitureShowcase from "./FurnitureShowcase";
import GrandCement from "./GrandCement";
import CeramicsFeatured from "./CeramicsFeatured";
import { Product } from "@/types/woocommerce";
import Link from "next/link";
import PromotionHUD from "../shop/PromotionHUD";
import RetailStories from "../shop/RetailStories";
import ProductQuickView from "../shop/ProductQuickView";
import CyberBanner from "@/components/cyber/CyberBanner";
import CyberFeaturedSection from "@/components/cyber/CyberFeaturedSection";
import CyberProductsMarquee from "@/components/cyber/CyberProductsMarquee";
import CyberFloatingButton from "@/components/cyber/CyberFloatingButton";
import ChristmasBanner from "../campaigns/ChristmasBanner";
import ChristmasFeaturedSection from "../campaigns/ChristmasFeaturedSection";
import ChristmasMarquee from "../campaigns/ChristmasMarquee";
import ChristmasSnowfall from "../campaigns/ChristmasSnowfall";
import ChristmasFairyLights from "../campaigns/ChristmasFairyLights";
import { CAMPAIGN_CONFIG } from "@/lib/constants";
import { useCyberCampaign } from "@/lib/campaigns/useCyberCampaign";

interface HomeClientProps {
  products: Product[];
  cyberProducts?: Product[];
}

export default function HomeClient({ products, cyberProducts = [] }: HomeClientProps) {
  const router = useRouter();
  const [selectedQuickProduct, setSelectedQuickProduct] = React.useState<Product | null>(null);
  const { isVisible: isCyberVisible } = useCyberCampaign();
  const [isMarqueeDismissed, setIsMarqueeDismissed] = React.useState(false);
  const isChristmasActive = CAMPAIGN_CONFIG.activeCampaign === "christmas_2026";
  const showMarquee = !isMarqueeDismissed && (isCyberVisible || CAMPAIGN_CONFIG.activeCampaign === "zanzini_june" || isChristmasActive);

  const { scrollYProgress } = useScroll();
  const scaleProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const cyberProductsAll = isCyberVisible 
    ? (cyberProducts.length > 0 ? cyberProducts : products.filter(p => 
        p.categories.some(cat => cat.slug.toLowerCase() === "cybermonday" || cat.slug.toLowerCase() === "cyberday")
      ))
    : (CAMPAIGN_CONFIG.activeCampaign === "zanzini_june"
      ? products.filter(p => 
          p.categories.some(cat => cat.slug.toLowerCase() === "zanzini-marca" || cat.slug.toLowerCase() === "zanzini")
        )
      : []);
  const SHOP_URL = "/tienda";

  return (
    <div className={styles.page} style={{ backgroundColor: '#FFFFFF', color: 'var(--brand-navy)', minHeight: '100vh', width: '100%' }}>
      
      {/* 🚀 BARRA DE PROGRESO (DORADO CHAMPAGNE SÓLIDO SIN GRADIENTES) */}
      <motion.div style={{ scaleX: scaleProgress, position: 'fixed', top: 0, left: 0, right: 0, height: '3px', backgroundColor: isCyberVisible ? '#D90429' : isChristmasActive ? '#D4AF37' : 'var(--primary-gold)', zIndex: 9999, transformOrigin: '0%' }} />

      {/* ❄️ NIEVE FÍSICA REAL CON COPOS NAVIDEÑOS (react-snowfall) */}
      {isChristmasActive && <ChristmasSnowfall />}

      {showMarquee && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 10000 }}>
          {isCyberVisible ? (
            <CyberMarquee onClose={() => setIsMarqueeDismissed(true)} />
          ) : isChristmasActive ? (
            <>
              <ChristmasMarquee onClose={() => setIsMarqueeDismissed(true)} />
              <div style={{ marginTop: '-2px', pointerEvents: 'none' }}>
                <ChristmasFairyLights bulbCount={30} />
              </div>
            </>
          ) : (
            <JuneMarquee onClose={() => setIsMarqueeDismissed(true)} />
          )}
        </div>
      )}

      {/* Override navigation top position if marquee is open & responsive styling */}
      <style jsx global>{`
        .nav-container {
          top: ${showMarquee ? '40px' : '0px'} !important;
          transition: top 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        @media (max-width: 1024px) {
          .heritage-section { padding: 80px 5% !important; }
          .heritage-grid { gap: 50px !important; }
        }
        @media (max-width: 768px) {
          .heritage-section { padding: 60px 5% !important; }
        }
      `}</style>

      <Navigation transparent={true} hideUntilScroll={isCyberVisible} />
      <PromotionHUD products={products} onQuickView={(prod) => setSelectedQuickProduct(prod)} />
      <CyberFloatingButton />
      
      <main style={{ width: '100%', paddingTop: showMarquee ? '40px' : '0px', transition: 'padding-top 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        {/* ⚡ BANNER DESTACADO CYBER MONDAY 2026 */}
        <CyberBanner />

        <HeroSpectacular 
          products={products} 
          onQuickView={(prod) => setSelectedQuickProduct(prod)} 
        />

        {/* 🎄 BANNER OFICIAL: NAVIDAD AUSTRAL 2026 */}
        {isChristmasActive && <ChristmasBanner />}

        {/* ⚡ MARQUESINA DE PRODUCTOS CYBER BAJO EL HERO */}
        <CyberProductsMarquee 
          products={cyberProductsAll.length > 0 ? cyberProductsAll : products} 
          onQuickView={(prod) => setSelectedQuickProduct(prod)} 
        />

        {/* 🌟 FOGÓN CLÁSICO BANNER IMAGEN COMPLETA CLICKEABLE CON MOVIMIENTO */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ 
            maxWidth: '1400px', 
            margin: '40px auto 60px auto',
            padding: '0 5%'
          }}
        >
          <Link href="/tienda/fogon-clasico" style={{ display: 'block', textDecoration: 'none' }}>
            <motion.div
              whileHover={{ 
                scale: 1.015,
                y: -6,
                boxShadow: '0 30px 60px rgba(0,0,0,0.15)'
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                display: 'block'
              }}
            >
              <img 
                src="/images/Fogon-oferta.webp" 
                style={{ 
                  width: '100%', 
                  height: 'auto', 
                  display: 'block'
                }} 
                alt="Oferta Fogón Clásico" 
              />
            </motion.div>
          </Link>
        </motion.section>

        <CeramicsFeatured />

        {/* 🎨 SECCIÓN DESTACADA BARNICES Y LASURES XYLAZEL */}
        <XylazelShowcase />

        {/* 🎁 SECCIÓN DESTACADA: ESPECIAL NAVIDAD AUSTRAL */}
        {isChristmasActive && (
          <ChristmasFeaturedSection 
            products={products} 
            onQuickView={(prod) => setSelectedQuickProduct(prod)} 
          />
        )}

        {/* 🔥 SECCIÓN DESTACADA CYBER MONDAY CON 8 PRODUCTOS REALES CONECTADOS A WOOCOMMERCE */}
        <CyberFeaturedSection 
          products={cyberProductsAll} 
          onQuickView={(prod) => setSelectedQuickProduct(prod)} 
        />

        {CAMPAIGN_CONFIG.activeCampaign === "zanzini_june" && <JuneSpecialBanner />}


        <div style={{ marginTop: '40px', marginBottom: '40px', display: 'flex', justifyContent: 'center' }}>
          <RetailStories 
              activeCategory="Todos" 
              onCategoryChange={(cat) => router.push(`/tienda?category=${cat}`)} 
          />
        </div>

        <FeaturedCarousel 
          products={products.length > 0 ? products : []} 
          onQuickView={(prod) => setSelectedQuickProduct(prod)}
        />
        <GrandCement onQuickView={(prod) => setSelectedQuickProduct(prod)} />
        <FurnitureShowcase />
        <CategoryBento />
        <TrustBar />

        {/* 🏢 HISTORIA Y TRADICIÓN */}
        <section style={{ padding: '120px 5%', maxWidth: '1400px', margin: '0 auto', backgroundColor: '#FFF' }} className="heritage-section">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '100px', alignItems: 'center' }} className="heritage-grid">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} viewport={{ once: true }}>
                    <span style={{ color: 'var(--primary-gold)', fontSize: '11px', fontWeight: 900, letterSpacing: '0.4em', textTransform: 'uppercase' }}>Patrimonio Regional</span>
                    <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, textTransform: 'uppercase', margin: '20px 0', lineHeight: 0.9, color: 'var(--brand-navy)' }}>TRADICIÓN <br/>DESDE 1978.</h2>
                    <p style={{ fontSize: '1rem', lineHeight: 1.6, opacity: 0.8, marginBottom: '40px', maxWidth: '350px' }}>
                        Casi cinco décadas forjando el comercio austral con equipamiento que resiste el fin del mundo.
                    </p>
                    <div>
                        <Link href={SHOP_URL} className="gold-shimmer" style={{ textDecoration: 'none', color: 'var(--brand-navy)', padding: '20px 45px', borderRadius: '4px', fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>Ver Catálogo Técnico</Link>
                    </div>
                </motion.div>
                
                <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} viewport={{ once: true }} style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: '20px', border: '1px solid var(--primary-gold)', zIndex: 0, transform: 'translate(10px, 10px)', borderRadius: '32px' }} />
                    <img src="/images/heritage.webp" style={{ width: '100%', borderRadius: '32px', boxShadow: '0 40px 80px rgba(0,0,0,0.15)', position: 'relative', zIndex: 1 }} alt="Tradición Comercial" />
                </motion.div>
            </div>
        </section>

        {/* 🏆 FRASE DE CIERRE */}
        <section style={{ padding: '150px 5%', textAlign: 'center', backgroundColor: '#FAFAFA' }}>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.04em', lineHeight: 0.9 }}>
                SOLIDEZ QUE <br/><span style={{ color: 'var(--primary-gold)' }}>CONSTRUYE FUTURO.</span>
            </motion.h2>
            <div style={{ width: '150px', height: '2px', background: 'var(--primary-gold)', margin: '50px auto' }} />
            <Link href={SHOP_URL} style={{ color: 'var(--brand-navy)', textDecoration: 'none', fontWeight: 900, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.3em', border: '2px solid var(--brand-navy)', padding: '20px 60px', borderRadius: '100px' }} className="hover:bg-[var(--brand-navy)] hover:text-white transition-all duration-500">Tienda Online Oficial</Link>
        </section>
      </main>

      <ProductQuickView 
        product={selectedQuickProduct} 
        isOpen={!!selectedQuickProduct} 
        onClose={() => setSelectedQuickProduct(null)} 
      />


    </div>
  );
}
