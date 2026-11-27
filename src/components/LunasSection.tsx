"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";
import { waLink } from "@/lib/site";

/* ─────────────────────────────────────────────
   TIPOS
───────────────────────────────────────────── */
interface LunaItem {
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

/* ─────────────────────────────────────────────
   DATOS — 4 TARJETAS DE LUNAS & TRATAMIENTOS
───────────────────────────────────────────── */
const lunasItems: LunaItem[] = [
  {
    id: "lentes-zeiss-historia",
    tipo: "Tecnología Alemana",
    titulo: "Lentes ZEISS originales",
    descripcion:
      "Más de 175 años de innovación óptica. Centro oficial ZEISS Vision Expert en Loja con tallado digital de alta definición.",
    imagen: "/home/luna-zeiss-original.webp",
    imagenAlt: "Lentes y lunas alemanas ZEISS en Óptica Loja",
    conocerTexto: "Historia ZEISS ↗",
    conocerHref: "/lentes-zeiss-loja",
    botonTexto: "Asesoría ZEISS",
    botonMensaje:
      "Hola Óptica Loja, deseo información y asesoría sobre lunas y lentes ZEISS alemanes.",
    botonVariante: "azul",
    badgeExtra: "Desde 1846",
  },
  {
    id: "antirreflejo-duravision",
    tipo: "Tratamiento Óptico",
    titulo: "Tratamiento Antirreflejo",
    descripcion:
      "Elimina destellos molestos de luces artificiales y pantallas. Claridad cristalina, capa repelente al agua y alta resistencia a rayas.",
    imagen: "/home/luna-antirreflejo.webp",
    imagenAlt: "Lunas con tratamiento antirreflejo en Loja",
    conocerTexto: "Conocer ↗",
    conocerHref: "/lentes-zeiss-loja#tratamientos",
    botonTexto: "Preguntar por WhatsApp",
    botonMensaje:
      "Hola Óptica Loja, deseo cotizar lunas con tratamiento antirreflejo de alta durabilidad.",
    botonVariante: "negro",
  },
  {
    id: "photofusion-x",
    tipo: "Fotosensibles Inteligentes",
    titulo: "ZEISS PhotoFusion X",
    descripcion:
      "Se oscurecen rápidamente con la radiación solar y se aclaran al instante en interiores. 100% protección UV400 todo el día.",
    imagen: "/home/luna-photofusion.webp",
    imagenAlt: "Lentes fotocromáticos inteligentes ZEISS PhotoFusion X en Loja",
    conocerTexto: "Conocer ↗",
    conocerHref: "/lentes-zeiss-loja#photofusion",
    botonTexto: "Preguntar por WhatsApp",
    botonMensaje:
      "Hola Óptica Loja, deseo consultar sobre lentes fotosensibles ZEISS PhotoFusion X.",
    botonVariante: "negro",
    badgeExtra: "Sol & Interior",
  },
  {
    id: "drivesafe",
    tipo: "Conducción Segura",
    titulo: "Lentes ZEISS DriveSafe",
    descripcion:
      "Reduce hasta un 64% los molestos deslumbramientos de faros LED al manejar de noche. Visión precisa en lluvia, neblina y carretera.",
    imagen: "/home/luna-drivesafe.webp",
    imagenAlt: "Lunas para conducir de noche ZEISS DriveSafe en Loja",
    conocerTexto: "Conocer ↗",
    conocerHref: "/lentes-zeiss-loja#drivesafe",
    botonTexto: "Preguntar por WhatsApp",
    botonMensaje:
      "Hola Óptica Loja, deseo información sobre los lentes ZEISS DriveSafe para manejar seguro.",
    botonVariante: "negro",
    badgeExtra: "Seguridad Vial",
  },
];

/* ─────────────────────────────────────────────
   ÍCONOS SVG LIMPIOS (LINEALES)
───────────────────────────────────────────── */
function IconWhatsApp() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="#ffffff"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.51c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.12-.23-.19-.48-.31" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   SUB-COMPONENTE: Tarjeta Estándar de Luna
───────────────────────────────────────────── */
function LunaCard({ item }: { item: LunaItem }) {
  return (
    <article className="opti-card">
      {/* ── FOTO CON CHIP FLOTANTE ── */}
      <div className="opti-card__media">
        <Image
          src={item.imagen}
          alt={item.imagenAlt}
          width={500}
          height={400}
          className="opti-card__img"
          loading="lazy"
        />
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
   COMPONENTE PRINCIPAL: LunasSection
───────────────────────────────────────────── */
export function LunasSection() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);

  const TOTAL = lunasItems.length; // 4 tarjetas

  /* ── Navegación móvil con scrollTo ── */
  const scrollToIdx = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;

    const clamped = Math.max(0, Math.min(idx, TOTAL - 1));
    const items = track.querySelectorAll(".opti-slider-item");
    const targetItem = items[clamped] as HTMLElement | undefined;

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
      className="section section--white opti-catalogo-section opti-lunas-section"
      id="lunas"
      aria-labelledby="opti-lunas-title"
    >
      <div className="cr-wrap">
        {/* ── CABECERA 2 COLUMNAS ── */}
        <div className="opti-cat-header">
          <div className="opti-cat-header__left">
            <span className="opti-cat-eyebrow">+ LUNAS &amp; TRATAMIENTOS</span>
            <h2 id="opti-lunas-title" className="opti-cat-heading">
              Lunas de alta <span className="opti-highlight">precisión</span>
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
              Lentes alemanes ZEISS y tratamientos avanzados en Loja: máxima
              claridad, protección solar inteligente y conducción segura día y
              noche.
            </p>
          </div>
        </div>

        {/* ── DESKTOP: 1 FILA DE 4 COLUMNAS ── */}
        <div
          className="opti-cat-grid opti-cat-grid--4cols"
          aria-label="Catálogo de lunas y tratamientos"
        >
          {lunasItems.map((item) => (
            <LunaCard key={item.id} item={item} />
          ))}
        </div>

        {/* ── MÓVIL: SLIDER NATIVO CON PEEK INTENCIONAL ── */}
        <div className="opti-slider-wrap" aria-label="Lunas deslizables">
          <div
            className="opti-slider-track"
            ref={trackRef}
            onScroll={handleScroll}
          >
            {lunasItems.map((item) => (
              <div key={item.id} className="opti-slider-item">
                <LunaCard item={item} />
              </div>
            ))}
          </div>

          {/* Controles de slider móvil */}
          <div className="opti-slider-controls">
            <button
              className="opti-slider-arrow"
              onClick={() => scrollToIdx(current - 1)}
              disabled={current === 0}
              aria-label="Anterior"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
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
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LunasSection;
