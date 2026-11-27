"use client";

import Image from "next/image";
import { useRef, useState, useCallback, useEffect } from "react";
import { waLink } from "@/lib/site";

/* ─────────────────────────────────────────────
   TIPOS
───────────────────────────────────────────── */
interface CatalogoItem {
  id: string;
  tipo: string;
  titulo: string;
  descripcion: string;
  imagen: string;
  imagenAlt: string;
  conocerTexto: string;
  conocerHref: string;
  botonTexto: string;
  botonMensaje: string;
  botonVariante: "azul" | "negro";
  badgeExtra?: string;
}

interface MarcaItem {
  nombre: string;
  url: string;
  colorFondo: string;
  gradiente: string;
}

/* ─────────────────────────────────────────────
   DATOS — 4 TARJETAS PRINCIPALES (según audio y Opti+)
───────────────────────────────────────────── */
const catalogoItems: CatalogoItem[] = [
  {
    id: "examen-visual",
    tipo: "Servicio",
    titulo: "Examen visual completo",
    descripcion:
      "30 minutos con el optómetra y equipos especializados. $15, gratis si compras tus lentes.",
    imagen: "/home/catalogo-examen-visual.webp",
    imagenAlt: "Examen visual completo computarizado en Óptica Loja",
    conocerTexto: "Conocer",
    conocerHref: "/examen-visual-loja",
    botonTexto: "Agendar examen",
    botonMensaje: "Hola Óptica Loja, deseo agendar mi examen visual completo.",
    botonVariante: "azul",
  },
  {
    id: "terapia-visual",
    tipo: "Terapia Visual",
    titulo: "Terapia visual y estrabismo",
    descripcion:
      "Rehabilitación para estrabismo y ojo vago. Único centro activo con terapia visual en Loja.",
    imagen: "/home/catalogo-terapia-visual.webp",
    imagenAlt: "Terapia visual y corrección de estrabismo en Loja",
    conocerTexto: "Conocer ↗",
    conocerHref: "/terapia-visual-estrabismo-loja",
    botonTexto: "Consultar cita",
    botonMensaje: "Hola Óptica Loja, deseo información sobre terapia visual para estrabismo o ambliopía.",
    botonVariante: "azul",
    badgeExtra: "Único en Loja",
  },
  {
    id: "lentes-contacto",
    tipo: "Adaptación",
    titulo: "Lentes de contacto esclerales",
    descripcion:
      "Adaptación guiada con Pentacam para queratocono, córneas complejas y astigmatismo alto.",
    imagen: "/home/catalogo-lentes-contacto.webp",
    imagenAlt: "Lentes de contacto esclerales y especiales en Loja",
    conocerTexto: "Conocer ↗",
    conocerHref: "/lentes-de-contacto-loja",
    botonTexto: "Preguntar por WhatsApp",
    botonMensaje: "Hola Óptica Loja, deseo información sobre lentes de contacto esclerales o especiales.",
    botonVariante: "negro",
  },
  {
    id: "armazones",
    tipo: "Armazones",
    titulo: "Armazones ópticos & ZEISS",
    descripcion:
      "Metal y acetato de marcas originales. Lunas alemanas ZEISS exclusivas en Loja.",
    imagen: "/home/catalogo-armazones.webp",
    imagenAlt: "Armazones ópticos con lentes alemanes ZEISS en Loja",
    conocerTexto: "Conocer ↗",
    conocerHref: "/lentes-zeiss-loja",
    botonTexto: "Preguntar por WhatsApp",
    botonMensaje: "Hola Óptica Loja, deseo ver opciones de armazones ópticos con lunas ZEISS.",
    botonVariante: "negro",
  },
];

/* ─────────────────────────────────────────────
   DATOS — MARCAS (5ª tarjeta con rotador interactivo)
───────────────────────────────────────────── */
const marcas: MarcaItem[] = [
  {
    nombre: "Ray-Ban",
    url: "https://www.ray-ban.com/",
    colorFondo: "#18181b",
    gradiente: "linear-gradient(135deg, #27272a 0%, #09090b 100%)",
  },
  {
    nombre: "Oakley",
    url: "https://www.oakley.com/",
    colorFondo: "#0f172a",
    gradiente: "linear-gradient(135deg, #1e293b 0%, #020617 100%)",
  },
  {
    nombre: "Carolina Herrera",
    url: "https://www.carolinaherrera.com/",
    colorFondo: "#831843",
    gradiente: "linear-gradient(135deg, #9d174d 0%, #500724 100%)",
  },
  {
    nombre: "Guess",
    url: "https://www.guess.com/",
    colorFondo: "#1e1b4b",
    gradiente: "linear-gradient(135deg, #312e81 0%, #0f172a 100%)",
  },
  {
    nombre: "Tous",
    url: "https://www.tous.com/",
    colorFondo: "#042f2e",
    gradiente: "linear-gradient(135deg, #115e59 0%, #022c22 100%)",
  },
  {
    nombre: "Tommy Hilfiger",
    url: "https://global.tommy.com/",
    colorFondo: "#1e293b",
    gradiente: "linear-gradient(135deg, #1e3a8a 0%, #881337 100%)",
  },
];

/* ─────────────────────────────────────────────
   ÍCONOS VECTORIALES EXACTOS
───────────────────────────────────────────── */
function IconWhatsApp() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.969 0-3.81-.524-5.4-1.433l-.387-.229-4.012.987.987-3.996-.248-.402A9.942 9.942 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

/* ─────────────────────────────────────────────
   SUB-COMPONENTE: Tarjeta Estándar
───────────────────────────────────────────── */
function CatalogoCard({ item }: { item: CatalogoItem }) {
  return (
    <article className="opti-card">
      {/* ── FOTO CON CHIP CONOCER FLOTANTE ── */}
      <div className="opti-card__media">
        <Image
          src={item.imagen}
          alt={item.imagenAlt}
          width={500}
          height={400}
          className="opti-card__img"
          loading="lazy"
        />
        {/* Chip "Conocer" estilo Opti+ */}
        <a href={item.conocerHref} className="opti-chip-conocer">
          {item.conocerTexto}
        </a>
        {item.badgeExtra && (
          <span className="opti-badge-extra">{item.badgeExtra}</span>
        )}
      </div>

      {/* ── CUERPO DE LA TARJETA ── */}
      <div className="opti-card__body">
        <span className="opti-card__type">{item.tipo}</span>
        <h3 className="opti-card__title">{item.titulo}</h3>
        <p className="opti-card__desc">{item.descripcion}</p>

        {/* ── BOTÓN FULL-WIDTH INFERIOR ── */}
        <div className="opti-card__footer">
          <a
            href={waLink(item.botonMensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className={`opti-btn opti-btn--${item.botonVariante}`}
          >
            {item.botonVariante === "azul" ? <IconCalendar /> : <IconWhatsApp />}
            <span>{item.botonTexto}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────
   SUB-COMPONENTE: Tarjeta de Marcas (Rotador)
───────────────────────────────────────────── */
function MarcasRotadorCard() {
  const [current, setCurrent] = useState(0);
  const total = marcas.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % total);
    }, 3200);
    return () => clearInterval(timer);
  }, [total]);

  const marca = marcas[current];

  return (
    <article className="opti-card opti-card--marcas">
      {/* ── FOTO / BANNER DE MARCA ESTUDIO ── */}
      <div
        className="opti-card__media opti-card__media--marcas"
        style={{ background: marca.gradiente }}
      >
        {/* Chip "Conocer Marca ↗" flotante estilo Opti+ */}
        <a
          href={marca.url}
          target="_blank"
          rel="noopener noreferrer"
          className="opti-chip-conocer"
        >
          Conocer {marca.nombre} ↗
        </a>

        {/* Ilustración o logo de marca centrado y elegante */}
        <div className="opti-marca-showcase">
          <svg className="opti-marca-glasses-icon" viewBox="0 0 100 36" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Lente izquierdo */}
            <rect x="5" y="6" width="38" height="24" rx="10" />
            {/* Lente derecho */}
            <rect x="57" y="6" width="38" height="24" rx="10" />
            {/* Puente */}
            <path d="M43 14 C47 11, 53 11, 57 14" />
            {/* Patillas */}
            <path d="M5 12 L1 10" />
            <path d="M95 12 L99 10" />
          </svg>
          <span className="opti-marca-title-overlay">{marca.nombre}</span>
        </div>

        {/* Indicadores dots sobre la foto (estilo Opti+) */}
        <div className="opti-marca-dots-bar" role="tablist" aria-label="Marcas">
          {marcas.map((m, i) => (
            <button
              key={m.nombre}
              type="button"
              role="tab"
              aria-label={`Ver marca ${m.nombre}`}
              aria-selected={i === current}
              className={`opti-marca-dot${i === current ? " is-active" : ""}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>

      {/* ── CUERPO ── */}
      <div className="opti-card__body">
        <span className="opti-card__type">Marcas originales</span>
        <h3 className="opti-card__title">Las marcas que te gustan</h3>
        <p className="opti-card__desc">
          Armazones y gafas de sol originales con garantía de autenticidad en Loja.
        </p>

        {/* ── BOTÓN NEGRO FULL-WIDTH ── */}
        <div className="opti-card__footer">
          <a
            href={waLink(`Hola Óptica Loja, deseo consultar modelos y precios de ${marca.nombre}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="opti-btn opti-btn--negro"
          >
            <IconWhatsApp />
            <span>Preguntar por {marca.nombre}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────
   COMPONENTE PRINCIPAL
───────────────────────────────────────────── */
export function CatalogoSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const TOTAL = catalogoItems.length + 1; // 4 estándar + 1 marcas
  const isScrollingRef = useRef(false);

  /* ── Navegación flechas y dots ── */
  const scrollToIdx = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(idx, TOTAL - 1));
    const targetItem = track.children[clamped] as HTMLElement | null;
    if (!targetItem) return;

    isScrollingRef.current = true;
    setCurrent(clamped);

    const targetLeft = targetItem.offsetLeft - track.offsetLeft - 16;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });

    setTimeout(() => {
      isScrollingRef.current = false;
    }, 450);
  }, [TOTAL]);

  /* ── Sincronización suave con scroll nativo ── */
  const handleScroll = useCallback(() => {
    if (isScrollingRef.current) return;
    const track = trackRef.current;
    if (!track) return;

    const scrollLeft = track.scrollLeft;
    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    let closestIdx = 0;
    let minDiff = Infinity;
    const trackLeft = track.offsetLeft;

    children.forEach((child, index) => {
      const childPos = child.offsetLeft - trackLeft - 16;
      const diff = Math.abs(scrollLeft - childPos);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = index;
      }
    });

    setCurrent(closestIdx);
  }, []);

  return (
    <section
      className="section section--white opti-catalogo-section"
      id="catalogo"
      aria-labelledby="opti-cat-title"
    >
      <div className="cr-wrap">
        {/* ── CABECERA ESTILO OPTI+ (2 columnas en desktop) ── */}
        <div className="opti-cat-header">
          <div className="opti-cat-header__left">
            <span className="opti-cat-eyebrow">+ CATÁLOGO</span>
            <h2 id="opti-cat-title" className="opti-cat-heading">
              Todo para <span className="opti-highlight">ver bien</span>
            </h2>
            {/* Aviso visual para deslizar (solo visible en móvil) */}
            <div className="opti-swipe-hint" aria-hidden="true">
              <svg
                className="opti-swipe-arrow"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
              <span>Desliza para ver más</span>
            </div>
          </div>
          <div className="opti-cat-header__right">
            <p className="opti-cat-lead">
              Empieza con tu examen visual y elige tus lentes: armazones, marcas
              originales y tratamientos de alta precisión en Loja.
            </p>
          </div>
        </div>

        {/* ── DESKTOP: 1 FILA EXACTA DE 5 COLUMNAS ── */}
        <div className="opti-cat-grid" aria-label="Catálogo de servicios y productos">
          {catalogoItems.map((item) => (
            <CatalogoCard key={item.id} item={item} />
          ))}
          <MarcasRotadorCard />
        </div>

        {/* ── MÓVIL: SLIDER NATIVO CON PEEK INTENCIONAL ── */}
        <div className="opti-slider-wrap" aria-label="Catálogo deslizable">
          <div
            className="opti-slider-track"
            ref={trackRef}
            onScroll={handleScroll}
          >
            {catalogoItems.map((item) => (
              <div key={item.id} className="opti-slider-item">
                <CatalogoCard item={item} />
              </div>
            ))}
            <div className="opti-slider-item">
              <MarcasRotadorCard />
            </div>
          </div>

          {/* Controles de slider móvil */}
          <div className="opti-slider-controls">
            <button
              className="opti-slider-arrow"
              onClick={() => scrollToIdx(current - 1)}
              disabled={current === 0}
              aria-label="Anterior"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <div className="opti-slider-dots" role="tablist">
              {Array.from({ length: TOTAL }).map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  className={`opti-slider-dot${i === current ? " is-active" : ""}`}
                  onClick={() => scrollToIdx(i)}
                  aria-label={`Página ${i + 1} de ${TOTAL}`}
                />
              ))}
            </div>

            <button
              className="opti-slider-arrow"
              onClick={() => scrollToIdx(current + 1)}
              disabled={current === TOTAL - 1}
              aria-label="Siguiente"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
