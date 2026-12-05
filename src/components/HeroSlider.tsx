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
import { scrollToNextSection } from "@/lib/scrollToNextSection";
import { ScrollArrows } from "./ScrollArrows";

/* ── Tipado del slide ─────────────────────────────────────────────────── */
interface SlideData {
  /** Ruta de la imagen para Desktop (horizontal) */
  image: string;
  /** Variante liviana para Desktop (hasta 1280 px de ancho) */
  imageSmall?: string;
  /** Ruta de la imagen para Móvil (vertical/cuadrada) opcional */
  mobileImage?: string;
  /** Variante liviana para Móvil (hasta 540 px de ancho) */
  mobileImageSmall?: string;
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
    imageSmall: "/images/Home/hero-1-desktop-1280.webp",
    mobileImage: "/images/Home/hero-1-mobile-1080x1200.webp",
    mobileImageSmall: "/images/Home/hero-1-mobile-540.webp",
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
    imageSmall: "/images/Home/hero-2-desktop-1280.webp",
    mobileImage: "/images/Home/hero-2-mobile-1080x1200.webp",
    mobileImageSmall: "/images/Home/hero-2-mobile-540.webp",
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
    imageSmall: "/images/Home/hero-3-desktop-1280.webp",
    mobileImage: "/images/Home/hero-3-mobile-1080x1200.webp",
    mobileImageSmall: "/images/Home/hero-3-mobile-540.webp",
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
  const [isOpenNow, setIsOpenNow] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  // Las slides 2 y 3 no se montan hasta después del LCP: así no compiten por
  // ancho de banda con la imagen principal (la que mide el LCP).
  const [extraSlidesReady, setExtraSlidesReady] = useState(false);
  const extraSlidesReadyRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const enableExtraSlides = useCallback(() => {
    if (extraSlidesReadyRef.current) return;
    extraSlidesReadyRef.current = true;
    setExtraSlidesReady(true);
  }, []);

  /* Detecta la preferencia del sistema de forma reactiva (sin desajustes de
     hidratación y reaccionando si el usuario la cambia). */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  useEffect(() => {
    const checkOpen = () => {
      const now = new Date();
      const ecTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Guayaquil" }));
      const day = ecTime.getDay(); // 0=Dom, 1-5=Lun-Vie, 6=Sab
      const mins = ecTime.getHours() * 60 + ecTime.getMinutes();
      if (day >= 1 && day <= 5) {
        setIsOpenNow(mins >= 9 * 60 && mins < 19 * 60);
      } else if (day === 6) {
        setIsOpenNow(mins >= 9 * 60 && mins < 14 * 60);
      } else {
        setIsOpenNow(false);
      }
    };
    checkOpen();
    const timer = setInterval(checkOpen, 60000);
    return () => clearInterval(timer);
  }, []);

  /* La altura mínima del hero en móvil se resuelve con CSS (100dvh - 114px).
     Antes se fijaba por JavaScript después del montaje, lo que provocaba un
     segundo render y un re-layout completo de la página. */
  /* Monta las slides 2 y 3 en cuanto el navegador registra el LCP.
     Si el observer no está disponible, se usa un respaldo corto. */
  useEffect(() => {
    let observer: PerformanceObserver | null = null;
    let fallback = 0;
    try {
      observer = new PerformanceObserver((list) => {
        if (list.getEntries().length > 0) {
          enableExtraSlides();
          observer?.disconnect();
        }
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
    } catch {
      enableExtraSlides();
    }
    fallback = window.setTimeout(enableExtraSlides, 4000);
    return () => {
      observer?.disconnect();
      if (fallback) window.clearTimeout(fallback);
    };
  }, [enableExtraSlides]);

  /** Cambia al slide anterior con wrapping circular */
  const prev = useCallback(() => {
    enableExtraSlides();
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActive((cur) => (cur - 1 + SLIDES.length) % SLIDES.length);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning, enableExtraSlides]);

  /** Cambia al slide siguiente con wrapping circular */
  const next = useCallback(() => {
    enableExtraSlides();
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActive((cur) => (cur + 1) % SLIDES.length);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning, enableExtraSlides]);

  /** Ir a un slide específico por índice */
  const goTo = useCallback(
    (idx: number) => {
      enableExtraSlides();
      if (isTransitioning || idx === active) return;
      setIsTransitioning(true);
      setActive(idx);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [active, isTransitioning, enableExtraSlides]
  );

  /* Autoplay — se pausa al hover/focus. Con "reducir movimiento" el cambio es
     más lento y solo cross-fade (el CSS desactiva zoom/zoom lento). */
  useEffect(() => {
    if (isPaused || !extraSlidesReady) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      next();
    }, prefersReducedMotion ? 8000 : 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, prefersReducedMotion, next, extraSlidesReady]);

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
      className="hs-split"
      aria-label="Slider principal de Óptica Loja"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="hs-split__main">
        {/* ── Columna Izquierda: Texto, Valor y Botones ── */}
        <div className="wrap hs-split__container">
          {/* Onda corporativa de fondo para llenar la zona baja de la columna */}
          <div className="hs-hero-wave" aria-hidden="true">
            <svg
              viewBox="0 0 1440 72"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              style={{ width: "100%", height: "100%", display: "block" }}
            >
              <path
                d="M0,48 C240,8 480,64 720,36 C960,8 1200,56 1440,24 L1440,72 L0,72 Z"
                fill="#58585b"
                opacity="0.12"
              />
              <path
                d="M0,56 C320,16 640,72 960,40 C1120,24 1300,52 1440,32 L1440,72 L0,72 Z"
                fill="#27a9e1"
                opacity="0.50"
              />
              <path
                d="M0,60 C320,20 640,76 960,44 C1120,28 1300,56 1440,36"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                opacity="0.55"
              />
            </svg>
          </div>

          <div className="hs-split__content">
            <div className="hs-split__brand-row hero-enter">
              <span className="hs-split__badge">
                <span className="dot-pulse" /> SALUD VISUAL &amp; TECNOLOGÍA ZEISS
              </span>
            </div>

            <h1 className="hs-split__title hero-enter hero-enter-d1">
              <span className="hs-split__title-brand">
                Óptica Loja
              </span>
              <span className="hs-split__title-main">LO MEJOR PARA TUS OJOS</span>
            </h1>

            <p className="hs-split__lead hero-enter hero-enter-d2">
              Centro oftalmológico, cirugía ocular y lentes alemanes ZEISS en Loja.
            </p>

            <div className="hs-split__highlights hero-enter hero-enter-d2">
              <span className="hs-split__chip">
                <span className="hs-split__chip-icon" aria-hidden="true">✓</span>
                <span>Examen visual computarizado</span>
              </span>
              <span className="hs-split__chip">
                <span className="hs-split__chip-icon" aria-hidden="true">✓</span>
                <span>Lunas ZEISS Vision Expert</span>
              </span>
              <span className="hs-split__chip">
                <span className="hs-split__chip-icon" aria-hidden="true">✓</span>
                <span>Oftalmología &amp; Cirugía</span>
              </span>
            </div>

            <div className="hs__actions hero-enter hero-enter-d3">
              <button
                type="button"
                className="btn btn--primary hs__btn"
                onClick={() => window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"))}
              >
                <span>Agenda aquí</span>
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
              </button>

              <a href="#catalogo" className="btn btn--outline hs__btn">
                <span>Ver Servicios</span>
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

            <div className="hs-split__bottom-row hero-enter hero-enter-d4">
              <div className={`hs-split__schedule ${isOpenNow ? "is-open" : "is-closed"}`}>
                <span className="hs-split__schedule-dot" aria-hidden="true" />
                <span className="hs-split__schedule-status">
                  {isOpenNow ? "ABIERTO AHORA" : "CERRADO AHORA"}
                </span>
                <span className="hs-split__schedule-hours">
                  Lun a Vie 09:00–19:00 · Sáb 09:00–14:00
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* ── Columna Derecha: Imagen Limpia sin difuminado ── */}
        <div className="hs-split__bg-wrap">
          {SLIDES.map((s, idx) => (
            <div
              key={s.image}
              className={`hs-split__slide ${idx === active ? "is-active" : ""}`}
              aria-hidden="true"
            >
              {(idx === 0 || extraSlidesReady) && (
                <picture className="hs-split__picture">
                  {s.mobileImage && (
                    <source
                      media="(max-width: 768px)"
                      srcSet={
                        s.mobileImageSmall
                          ? `${s.mobileImageSmall} 540w, ${s.mobileImage} 800w`
                          : s.mobileImage
                      }
                      sizes="100vw"
                    />
                  )}
                  <img
                    src={s.image}
                    srcSet={s.imageSmall ? `${s.imageSmall} 1280w, ${s.image} 1920w` : undefined}
                    sizes="(max-width: 768px) 100vw, 52vw"
                    alt={s.imageAlt}
                    className="hs-split__img"
                    style={{ objectPosition: s.focalDesktop || "center center" }}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "low"}
                    decoding="async"
                    draggable={false}
                  />
                </picture>
              )}
            </div>
          ))}

          <button
            type="button"
            className="hs-split__arrow hs-split__arrow--prev"
            onClick={prev}
            aria-label="Imagen anterior"
          >
            ‹
          </button>
          <button
            type="button"
            className="hs-split__arrow hs-split__arrow--next"
            onClick={next}
            aria-label="Imagen siguiente"
          >
            ›
          </button>

          <div className="hs-split__dots" role="tablist" aria-label="Seleccionar imagen" aria-hidden="true">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Ir a imagen ${idx + 1}`}
                className={`hs-split__dot ${idx === active ? "is-active" : ""}`}
                onClick={() => goTo(idx)}
                tabIndex={-1}
              />
            ))}
          </div>
        </div>

        {/* Escritorio: 3 flechas centradas, superpuestas arriba de la barra de confianza */}
        <div className="hs-scroll-arrows-row">
          <button
            type="button"
            className="hs-scroll-arrows-btn hs-scroll-arrows-btn--desktop"
            onClick={scrollToNextSection}
            aria-label="Ir a la siguiente sección"
          >
            <ScrollArrows variant="inline" />
          </button>
        </div>
      </div>

      {/* ── Barra Inferior de Confianza (3 columnas compactas en móvil y desktop) ── */}
      <div className="hs-trust-bar">
        <div className="wrap">
          <div className="hs-trust-bar__grid">
            <div className="hs-trust-item">
              <img
                src="/images/zeiss-logo.png"
                alt="Logo ZEISS"
                width={42}
                height={42}
                className="hs-trust-zeiss-img"
              />
              <div>
                <strong className="hs-trust-title">Tecnología ZEISS</strong>
                <span className="hs-trust-sub">Calidad óptica de nivel mundial</span>
              </div>
            </div>

            <div className="hs-trust-item">
              <div className="hs-trust-icon hs-trust-icon--pin" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
              </div>
              <div>
                <strong className="hs-trust-title">3 locales en Loja</strong>
                <span className="hs-trust-sub">Siempre cerca de ti</span>
              </div>
            </div>

            <div className="hs-trust-item">
              <div className="hs-trust-icon hs-trust-icon--google" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </div>
              <div>
                <strong className="hs-trust-title">4.9 ★ en Google</strong>
                <span className="hs-trust-sub">La confianza de nuestros pacientes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Móvil: 3 flechas repartidas debajo de la barra de confianza */}
      <div className="hs-scroll-cue-band">
        <button
          type="button"
          className="hs-scroll-arrows-btn hs-scroll-arrows-btn--band"
          onClick={scrollToNextSection}
          aria-label="Ir a la siguiente sección"
        >
          <ScrollArrows variant="band" />
        </button>
      </div>
    </section>
  );
}

export default HeroSlider;
