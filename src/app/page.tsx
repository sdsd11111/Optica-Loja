import type { Metadata } from "next";
import { preload } from "react-dom";
/**
 * HeroSlider: slider de imágenes full-width inspirado en gmo.com.ec.
 * Reemplaza al HeroLensWrapper (efecto de lente de optotipos).
 * El HeroLensWrapper se conserva en HeroOptotypeLensBg.tsx como componente
 * reutilizable para usos futuros.
 */
import { HeroSlider } from "@/components/HeroSlider";
import { CitaRapidaSection } from "@/components/CitaRapidaSection";
import { EquipoHomeSection } from "@/components/EquipoHomeSection";
import { DiagnosticoSection } from "@/components/DiagnosticoSection";
import { LocalesSection } from "@/components/LocalesSection";
import { ReviewFilter } from "@/components/ReviewFilter";
import { AboutCollage } from "@/components/AboutCollage";
import { BrandWave } from "@/components/BrandWave";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "La Mejor Óptica de Loja | Lentes ZEISS y salud visual",
  description:
    "La mejor óptica de Loja: examen visual computarizado, lentes ZEISS, lentes de contacto y atención oftalmológica especializada. Más de 25 años cuidando tu visión.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  // Precarga únicamente la primera imagen del hero (la del LCP). El navegador
  // elige la variante móvil o desktop según el media query y el srcset, sin
  // descargar la segunda slide antes de tiempo.
  preload("/images/Home/hero-1-mobile-1080x1200.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(max-width: 768px)",
    imageSrcSet:
      "/images/Home/hero-1-mobile-540.webp 540w, /images/Home/hero-1-mobile-1080x1200.webp 800w",
    imageSizes: "100vw",
  });
  preload("/images/Home/hero-desktop/hero-1-1920.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(min-width: 769px)",
    imageSrcSet:
      "/images/Home/hero-desktop/hero-1-1280.webp 1280w, /images/Home/hero-desktop/hero-1-1920.webp 1920w",
    imageSizes: "100vw",
  });

  return (
    <>
      {/* ── 1. HERO SLIDER INTEGRADO (Óptica Loja Grande + Slug + Botones dentro del Hero) ── */}
      <HeroSlider />

      {/* ── 1.1 TU CITA EN UN MINUTO (Conversión directa inspirada en Optimas) ── */}
      <div data-reveal="up">
        <CitaRapidaSection />
      </div>

      {/* ── 1.2 NUESTRO EQUIPO MÉDICO & OPTOMÉTRICO (Especialistas de Referencia) ── */}
      <EquipoHomeSection />

      {/* ── 2. DIAGNÓSTICO OFTALMOLÓGICO (PARALLAX CLÍNICO) ── */}
      <DiagnosticoSection />

      {/* Catálogo y Lunas se conservan en sus componentes
          (CatalogoSection.tsx y LunasSection.tsx), fuera de la home. */}

      {/* Línea divisoria celeste corporativa antes de Locales */}
      <div className="section-divider-cyan" aria-hidden="true" />

      {/* ── 4. NUESTROS LOCALES EN LOJA (Plano interactivo + 3 sedes) ── */}
      <div data-reveal="up">
        <LocalesSection />
      </div>

      {/* ── Onda corporativa invertida (divide locales y reseñas) ── */}
      <BrandWave flip toColor="var(--color-bg-paper, #f8f9fa)" />

      {/* ── 5. CALIFICACIONES & RESEÑAS ── */}
      <section className="section section--paper rating-section" id="resenas" aria-labelledby="rate-h">
        <div className="wrap wrap--narrow center">
          <div data-reveal="up">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> TU OPINIÓN NOS IMPORTA
            </span>
            <h2 id="rate-h" className="section__title" style={{ marginInline: "auto" }}>
              ¿Ya visitaste Óptica Loja? Cuéntanos tu experiencia
            </h2>
            <p className="lead" style={{ marginInline: "auto", marginBottom: "2rem" }}>
              Tu valoración ayuda a que más familias lojanas y de toda la provincia encuentren atención visual de confianza.
            </p>
          </div>
        </div>
        {/* Slider full-width */}
        <div data-reveal="fade">
          <ReviewFilter />
        </div>
      </section>

      {/* ── 6. QUIÉNES SOMOS: MÁS DE 25 AÑOS DE TRAYECTORIA (Cierre institucional) ── */}
      <div data-reveal="left">
        <AboutCollage />
      </div>
    </>
  );
}
