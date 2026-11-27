/**
 * HeroSlider.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Hero de pantalla completa con slider de imágenes para Óptica Loja.
 *
 * INSPIRACIÓN VISUAL: gmo.com.ec
 *   - Imagen full-width con object-fit: cover
 *   - Overlay degradado izquierdo para legibilidad del texto
 *   - Texto alineado a la izquierda con títulos grandes tipo serif/display
 *   - Flechas circulares outline en bordes izquierdo y derecho (centradas vertical)
 *   - Dots indicadores esquina inferior derecha
 *   - Autoplay 5 segundos, pausa al hover para accesibilidad
 *   - Transición: cross-fade suave (opacity)
 *
 * RESPONSIVIDAD:
 *   - Desktop (≥1024px): texto izquierda, imagen ocupa 100% ancho
 *   - Tablet (768-1023px): texto más compacto, imagen sigue siendo cover
 *   - Móvil (≤767px): imagen cubre todo, texto se posiciona en la parte inferior
 *     con fondo degradado ascendente para garantizar contraste
 *
 * ACCESIBILIDAD:
 *   - aria-live="polite" en región de slides
 *   - aria-label descriptivo en flechas y dots
 *   - Pausa automática al hover/focus para usuarios con preferencia de movimiento
 *   - Prefiere-reduced-motion: desactiva transición y autoplay
 *
 * CÓMO USAR:
 *   import { HeroSlider } from "@/components/HeroSlider";
 *   <HeroSlider />
 *
 * PERSONALIZAR SLIDES:
 *   Edita el array SLIDES más abajo. Cada slide acepta:
 *     - image:    ruta de la imagen en /public (string)
 *     - tag:      etiqueta pequeña sobre el título (ej. "ZEISS VISION EXPERT")
 *     - title:    título principal en dos líneas
 *     - subtitle: subtítulo/descripción corta
 *     - ctaLabel: texto del botón CTA
 *     - ctaHref:  enlace del botón (WhatsApp o ruta interna)
 *     - align:    "left" | "right" — posición del bloque de texto
 */

"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { waLink } from "@/lib/site";

/* ── Tipado del slide ─────────────────────────────────────────────────── */
interface SlideData {
  /** Ruta de la imagen para Desktop (horizontal) */
  image: string;
  /** Ruta de la imagen para Móvil (vertical/cuadrada) opcional */
  mobileImage?: string;
  /** Punto focal de la imagen en desktop (ej: 'center 25%') */
  focalDesktop?: string;
  /** Punto focal de la imagen en móvil (ej: 'center 40%') */
  focalMobile?: string;
  /** Texto alternativo de la imagen para accesibilidad */
  imageAlt: string;
  /** Etiqueta pequeña tipo badge encima del título */
  tag: string;
  /** Título principal del slide */
  title: string;
  /** Subtítulo o descripción corta */
  subtitle: string;
  /** Texto del botón CTA principal */
  ctaLabel: string;
  /** Href del botón CTA */
  ctaHref: string;
  /** Lado donde aparece el bloque de texto */
  align?: "left" | "right";
}

/* ── Configuración de slides ─────────────────────────────────────────── */
const SLIDES: SlideData[] = [
  {
    image: "/images/Home/hero-1-desktop-1920x750.webp",
    mobileImage: "/images/Home/hero-1-mobile-1080x1200.webp",
    focalDesktop: "center center",
    focalMobile: "center center",
    imageAlt: "Examen visual computarizado en Óptica Loja",
    tag: "ZEISS VISION EXPERT · LOJA",
    title: "Tu visión\nes nuestra prioridad",
    subtitle: "Examen visual computarizado sin costo con la compra de tus lentes. Más de 25 años cuidando la salud visual de Loja.",
    ctaLabel: "Agendar cita por WhatsApp",
    ctaHref: waLink("Hola Óptica Loja, quiero agendar mi examen visual."),
    align: "left",
  },
  {
    image: "/images/Home/hero-2-desktop-1920x750.webp",
    mobileImage: "/images/Home/hero-2-mobile-1080x1200.webp",
    focalDesktop: "center center",
    focalMobile: "center center",
    imageAlt: "Lentes de precisión alemana ZEISS en Óptica Loja",
    tag: "TECNOLOGÍA ALEMANA",
    title: "Lunas ZEISS\nde precisión",
    subtitle: "Centro de Certificación ZEISS Vision Expert en Loja. Nitidez óptica de máxima calidad con garantía alemana.",
    ctaLabel: "Solicitar asesoría ZEISS",
    ctaHref: waLink("Hola Óptica Loja, quiero información sobre lentes ZEISS."),
    align: "left",
  },
  {
    image: "/images/Home/hero-3-desktop-1920x750.webp",
    mobileImage: "/images/Home/hero-3-mobile-1080x1200.webp",
    focalDesktop: "center center",
    focalMobile: "center center",
    imageAlt: "Armazones exclusivos y salud visual integral en Óptica Loja",
    tag: "CALIDAD Y SALUD VISUAL",
    title: "Armazones exclusivos\ny estilo visual",
    subtitle: "Amplia variedad de monturas y lentes formulados para toda la familia con la garantía de más de 25 años.",
    ctaLabel: "Conocer promociones",
    ctaHref: waLink("Hola Óptica Loja, deseo información sobre armazones y promociones."),
    align: "left",
  },
];

/* ── Componente principal ────────────────────────────────────────────── */
export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [heroHeight, setHeroHeight] = useState<string | undefined>(undefined);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* En móvil (≤768px): fuerza la altura del hero via JS para garantizar que
     la MobileActionBar fija (74px) no tape el contenido del hero.
     Se actualiza en resize para cubrir cambios de orientación. */
  useEffect(() => {
    const MOBILE_BREAKPOINT = 768;
    const BOTTOM_BAR_H = 74; // px — altura de la MobileActionBar

    function updateHeight() {
      if (window.innerWidth <= MOBILE_BREAKPOINT) {
        setHeroHeight(`${window.innerHeight - BOTTOM_BAR_H}px`);
      } else {
        setHeroHeight(undefined); // desktop → CSS se encarga (90dvh)
      }
    }

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);
  const prefersReducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  /** Cambia al slide anterior con wrapping circular */
  const prev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActive((cur) => (cur - 1 + SLIDES.length) % SLIDES.length);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  /** Cambia al slide siguiente con wrapping circular */
  const next = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActive((cur) => (cur + 1) % SLIDES.length);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  /** Ir a un slide específico por índice */
  const goTo = useCallback(
    (idx: number) => {
      if (isTransitioning || idx === active) return;
      setIsTransitioning(true);
      setActive(idx);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [active, isTransitioning]
  );

  /* Autoplay — se pausa al hover y respeta prefers-reduced-motion */
  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      next();
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, prefersReducedMotion, next]);

  /* Soporte de teclado: flechas izquierda/derecha */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [prev, next]);

  const slide = SLIDES[active];

  return (
    <section
      className="hs"
      style={heroHeight ? { height: heroHeight } : undefined}
      aria-label="Slider principal de Óptica Loja"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* ── Imágenes: todas montadas en el DOM, solo la activa es visible ── */}
      {SLIDES.map((s, idx) => (
        <div
          key={s.image}
          className={`hs__slide ${idx === active ? "hs__slide--active" : ""}`}
          aria-hidden={idx !== active}
        >
          <picture className="hs__picture">
            {s.mobileImage && (
              <source
                media="(max-width: 768px)"
                srcSet={s.mobileImage}
              />
            )}
            <img
              src={s.image}
              alt={s.imageAlt}
              className="hs__img"
              style={{
                "--focal-desktop": s.focalDesktop || "center 25%",
                "--focal-mobile": s.focalMobile || s.focalDesktop || "center 22%",
              } as React.CSSProperties}
              loading={idx === 0 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "auto"}
              draggable={false}
            />
          </picture>
          {/* Degradado sobre la imagen para contraste y legibilidad impecable */}
          <div className="hs__overlay" aria-hidden="true" />
        </div>
      ))}

      {/* ── Contenido central sobre el Hero: H1 Óptica Loja + Slug + Botones ── */}
      <div className="hs__content-wrapper">
        <div className="wrap">
          <div className="hs__content-box">
            <span className="hs__tag-badge">
              <span className="dot-pulse" /> SALUD VISUAL &amp; TECNOLOGÍA ZEISS
            </span>
            <h1 className="hs__main-title">Óptica Loja</h1>
            <p className="hs__main-slug">Lo mejor para tus ojos en Óptica Loja</p>

            {/* Fila 1 de Acciones: Agendar cita & Ver catálogo */}
            <div className="hs__actions">
              <a
                href={waLink("Hola Óptica Loja, deseo agendar una cita.")}
                className="btn hs__btn hs__btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Agendar cita</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>

              <a
                href="#servicios"
                className="btn hs__btn hs__btn--secondary"
              >
                <span>Ver catálogo</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
              </a>
            </div>

            {/* Fila 2: Credenciales de Confianza */}
            <div className="hs__badges-row">
              {/* Botón 1: Estado del Horario (Visible siempre: desktop y móvil) */}
              <a href="#contacto" className="hs__pill-badge hs__pill-badge--status">
                <span className="hs__status-dot" aria-hidden="true" />
                <span className="hs__pill-text">
                  <strong>Abierto ahora</strong> · hasta las 19:00
                </span>
              </a>

              {/* Botón 2: Reseñas y Estrellas (Solo desktop/tablet para aligerar móvil) */}
              <a href="#resenas" className="hs__pill-badge hs__pill-badge--reviews hs__pill-badge--desktop-only">
                <span className="hs__stars" aria-label="5 de 5 estrellas">★★★★★</span>
                <span className="hs__pill-text">
                  <strong>4.9</strong> · 190+ reseñas en Google
                </span>
              </a>

              {/* Botón 3: Locales (Solo desktop/tablet para aligerar móvil) */}
              <a href="#locales" className="hs__pill-badge hs__pill-badge--branches hs__pill-badge--desktop-only">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="hs__pill-text">
                  <strong>3 locales</strong> en Loja
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Flecha izquierda (Anterior) ── */}
      <button
        type="button"
        className="hs__arrow hs__arrow--prev"
        onClick={prev}
        aria-label="Slide anterior"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* ── Flecha derecha (Siguiente) ── */}
      <button
        type="button"
        className="hs__arrow hs__arrow--next"
        onClick={next}
        aria-label="Siguiente slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="9 6 15 12 9 18" />
        </svg>
      </button>

      {/* ── Dots indicadores (esquina inferior derecha como GMO) ── */}
      <div className="hs__dots" role="tablist" aria-label="Slides del hero">
        {SLIDES.map((s, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-label={`Ir al slide ${idx + 1}: ${s.tag}`}
            className={`hs__dot ${idx === active ? "hs__dot--active" : ""}`}
            onClick={() => goTo(idx)}
          />
        ))}
      </div>

      {/* ── Barra de progreso del slide activo ── */}
      <div className="hs__progress" aria-hidden="true">
        <div
          className={`hs__progress-bar ${!isPaused && !prefersReducedMotion ? "hs__progress-bar--running" : ""}`}
          key={active} /* Reinicia la animación al cambiar slide */
        />
      </div>
    </section>
  );
}

export default HeroSlider;
