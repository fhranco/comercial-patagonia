"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { 
  ArrowRight, ShieldCheck, MapPin, HardHat, 
  ShoppingBag, Truck, CheckCircle2, TrendingUp, Calculator
} from "lucide-react";
import { BRAND_CONFIG } from "@/lib/constants";
import { Product } from "@/types/woocommerce";

interface HeroSpectacularProps {
  products?: Product[];
  onQuickView?: (product: Product) => void;
}

export default function HeroSpectacular({ products = [], onQuickView }: HeroSpectacularProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] 
      } 
    }
  };

  return (
    <section 
      id="hero-comodoro"
      className="hero-spectacular-section"
      style={{ 
        position: 'relative', 
        height: '100vh', 
        width: '100%', 
        backgroundColor: 'var(--brand-sky)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      {/* 🎬 BACKDROP CINEMÁTICO */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <motion.img 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.8 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="/images/hero-nuevo.png" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          alt="Construcción en Patagonia"
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.4) 100%)' }} />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ 
          position: 'relative',
          zIndex: 10,
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 5%',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '60px',
          alignItems: 'center'
        }}
        className="hero-grid-container"
      >
        <style jsx>{`
          @media (max-width: 1200px) {
            .hero-grid-container {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
              padding-top: 100px !important;
              padding-bottom: 50px !important;
            }
            :global(#hero-comodoro) { height: auto !important; min-height: 100vh; }
          }
          @media (max-width: 768px) {
            .hero-bento-cards {
              display: none !important;
            }
            .hero-left-column {
              display: flex !important;
              flex-direction: column !important;
              align-items: center !important;
              text-align: center !important;
            }
            :global(.hero-left-column > *) {
              margin-left: auto !important;
              margin-right: auto !important;
            }
            :global(.hero-cta-container) {
              flex-direction: column !important;
              align-items: stretch !important;
              width: 100% !important;
              gap: 16px !important;
            }
            :global(.hero-cta-container > a) {
              width: 100% !important;
              justify-content: center !important;
              text-align: center !important;
            }
          }
        `}</style>
        {/* 🏗️ LADO IZQUIERDO: BRANDING & CTA */}
        <div className="hero-left-column">
          <motion.div variants={itemVariants} style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '12px', 
            background: 'var(--brand-yellow)', 
            border: '1px solid var(--brand-yellow)',
            padding: '10px 20px',
            borderRadius: '100px',
            marginBottom: '50px',
            color: 'var(--brand-navy)',
            backdropFilter: 'blur(10px)'
          }}>
            <TrendingUp className="w-4 h-4" />
            <span style={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
              Distribuidor Oficial Patagonia
            </span>
          </motion.div>
 
          <motion.h1 variants={itemVariants} style={{ 
            color: 'var(--brand-navy)', 
            fontSize: 'clamp(2.5rem, 6vw, 5rem)', 
            fontWeight: 900, 
            lineHeight: 0.95,
            textTransform: 'uppercase',
            fontFamily: 'var(--font-heading)',
            marginBottom: '35px',
            letterSpacing: '-0.02em'
          }}>
            CEMENTO <br/>COMODORO <span style={{ color: 'var(--brand-blue)' }}>PCR</span>
          </motion.h1>
 
          <motion.p variants={itemVariants} style={{ 
            color: 'var(--brand-navy)', 
            fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', 
            maxWidth: '550px',
            marginBottom: '50px',
            lineHeight: 1.7,
            fontWeight: 400
          }}>
            Abastecimiento estratégico de Cemento Portland para obras de alta exigencia climática. Fraguado optimizado para la Patagonia y certificación de calidad IRAM.
          </motion.p>
 
          <motion.div className="hero-cta-container" variants={itemVariants} style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link 
              href="/tienda/cemento-comodoro-cpp-25-kilos" 
              className="gold-shimmer" 
              style={{ 
                textDecoration: 'none', color: 'var(--brand-navy)', padding: '20px 40px', borderRadius: '4px',
                fontWeight: 900, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.15em',
                display: 'flex', alignItems: 'center', gap: '15px',
                boxShadow: '0 20px 40px rgba(212, 175, 55, 0.2)'
              }}
            >
              Comprar Cemento <ShoppingBag className="w-4 h-4" />
            </Link>
 
            <Link 
              href={BRAND_CONFIG.calculatorUrl} 
              target="_blank"
              rel="noopener noreferrer"
              style={{ 
                backgroundColor: '#0E1F33', color: 'white', padding: '20px 40px', borderRadius: '4px',
                fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', display: 'flex', alignItems: 'center', gap: '20px',
                boxShadow: '0 20px 40px rgba(14, 31, 51, 0.4)', textDecoration: 'none'
              }} 
              className="hover:scale-105 transition-all group"
            >
              <span style={{ borderBottom: '2px solid white', paddingBottom: '2px' }}>CALCULADORA DE OBRA</span>
              <Calculator className="w-5 h-5 text-white" />
            </Link>
          </motion.div>
        </div>

        {/* 🧩 LADO DERECHO: BENTO ECO-CARDS */}
        <div className="hero-bento-cards" style={{ display: 'grid', gap: '24px' }}>
          {/* Card 1: Live Status */}
          <motion.div variants={itemVariants} className="titanium-glass" style={{ 
            padding: '35px', borderRadius: '24px', border: '1px solid rgba(14, 31, 51, 0.12)',
            background: 'rgba(255, 255, 255, 0.88)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 45px rgba(14, 31, 51, 0.06)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <motion.div 
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ width: '8px', height: '8px', background: '#25D366', borderRadius: '50%', boxShadow: '0 0 10px #25D366' }} 
                />
                <span style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', color: 'var(--brand-navy)', opacity: 0.75, letterSpacing: '0.1em' }}>Stock en Tiempo Real</span>
              </div>
              <CheckCircle2 className="w-5 h-5 text-[#25D366]" />
            </div>
            <h4 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '8px', color: 'var(--brand-navy)' }}>+2.5k Unidades</h4>
            <span style={{ fontSize: '13px', color: 'var(--brand-navy)', opacity: 0.8, fontWeight: 500 }}>Cemento Comodoro PCR en bodega Central Magallanes.</span>
          </motion.div>

          {/* Card 2: Logística Pro */}
          <motion.div variants={itemVariants} className="titanium-glass" style={{ 
            padding: '45px 35px', borderRadius: '24px', border: '1px solid rgba(212,175,55,0.35)',
            background: 'rgba(255, 255, 255, 0.88)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 45px rgba(14, 31, 51, 0.06)'
          }}>
            <Truck className="w-8 h-8" style={{ marginBottom: '25px', color: '#D4AF37' }} />
            <h4 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '8px', color: 'var(--brand-navy)' }}>Logística Express</h4>
            <p style={{ fontSize: '13px', color: 'var(--brand-navy)', opacity: 0.8, fontWeight: 500, lineHeight: 1.5 }}>Despacho directo a obra en Punta Arenas y alrededores en menos de 24hs con flota propia certificada.</p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <motion.div variants={itemVariants} className="titanium-glass" style={{ padding: '25px', borderRadius: '24px', textAlign: 'center', background: 'rgba(255, 255, 255, 0.88)', border: '1px solid rgba(14, 31, 51, 0.12)', boxShadow: '0 10px 25px rgba(14, 31, 51, 0.04)' }}>
              <span style={{ display: 'block', fontSize: '1.8rem', fontWeight: 900, color: 'var(--brand-navy)' }}>1978</span>
              <span style={{ fontSize: '9px', fontWeight: 900, color: 'var(--brand-navy)', opacity: 0.75, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Tradición Regional</span>
            </motion.div>
            <motion.div variants={itemVariants} className="titanium-glass" style={{ padding: '25px', borderRadius: '24px', textAlign: 'center', background: 'rgba(255, 255, 255, 0.88)', border: '1px solid rgba(14, 31, 51, 0.12)', boxShadow: '0 10px 25px rgba(14, 31, 51, 0.04)' }}>
              <ShieldCheck className="w-6 h-6 mx-auto mb-2 text-[#D4AF37]" />
              <span style={{ fontSize: '9px', fontWeight: 900, color: 'var(--brand-navy)', opacity: 0.75, textTransform: 'uppercase', letterSpacing: '0.2em' }}>Certificación IRAM</span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* 📟 INDICADOR DE SCROLL PREMIUM */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        style={{ 
          position: 'absolute', 
          bottom: '40px', 
          left: '50%', 
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px'
        }}
      >
        <motion.div 
          animate={{ height: [0, 60, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: '1px', background: 'var(--primary-gold)' }} 
        />
        <span style={{ fontSize: '8px', fontWeight: 900, textTransform: 'uppercase', color: 'var(--primary-gold)', letterSpacing: '0.5em', opacity: 0.6 }}>Explore el Catálogo</span>
      </motion.div>
    </section>
  );
}
