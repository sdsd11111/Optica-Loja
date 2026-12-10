"use client";

import Image from "next/image";
import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { site } from "@/lib/site";

/* ─────────────────────────────────────────────
   TIPOS
───────────────────────────────────────────── */
export interface LocalInfo {
  id: string;
  numero: number;
  tipo: "matriz" | "sucursal" | "proximamente";
  badgeTipo: string;
  nombre: string;
  tituloLista: string;
  direccion: string;
  referencia: string;
  imagen: string;
  imagenAlt: string;
  pinLeft: string; // % en el plano SVG
  pinTop: string;  // % en el plano SVG
  rating: string;
  reviewsCount: string;
  horarioSemana: string;
  horarioSabado: string;
  gmapsUrl: string;
  waMensaje: string;
  /** WhatsApp propio de la sede (si no se define, usa el principal). */
  whatsapp?: string;
  esProximo?: boolean;
}

/* ─────────────────────────────────────────────
   DATOS REALES DE LAS 3 SUCURSALES DE ÓPTICA LOJA
───────────────────────────────────────────── */
const LOCALES_LISTA: LocalInfo[] = [
  {
    id: "matriz-10-agosto",
    numero: 1,
    tipo: "matriz",
    badgeTipo: "Sede Matriz",
    nombre: "10 de Agosto (Matriz)",
    tituloLista: "10 de Agosto (Sede Central)",
    direccion: "Calle 10 de Agosto, entre Olmedo y Juan José Peña",
    referencia: "Frente a Brasa y Leña, en la tradicional calle óptica de Loja",
    imagen: "/home/local-matriz-10-agosto.webp",
    imagenAlt: "Fachada y local central de Óptica Loja en la calle 10 de Agosto",
    pinLeft: "34%",
    pinTop: "62%",
    rating: "4.9",
    reviewsCount: "230+",
    horarioSemana: "09:00 – 19:00",
    horarioSabado: "09:00 – 14:00",
    gmapsUrl:
      "https://maps.app.goo.gl/auvJga39Z6uuZjGU7",
    waMensaje:
      "Hola Óptica Loja, deseo agendar una cita o consultar sobre la Sede Matriz en la 10 de Agosto.",
  },
  {
    id: "sucursal-24-mayo",
    numero: 2,
    tipo: "sucursal",
    badgeTipo: "Sucursal Activa",
    nombre: "24 de Mayo y Eguiguren",
    tituloLista: "24 de Mayo (Lomas Visión)",
    direccion: "24 de Mayo 178/66 y José Antonio Eguiguren (Esquina)",
    referencia: "Centro Oftalmológico Lomas Visión / Opt. Fernando Lomas",
    imagen: "/home/local-24-mayo.webp",
    imagenAlt: "Sucursal Lomas Visión en 24 de Mayo y José Antonio Eguiguren",
    pinLeft: "80%",
    pinTop: "24%",
    rating: "4.9",
    reviewsCount: "50+",
    horarioSemana: "09:00 – 19:00",
    horarioSabado: "09:00 – 14:00",
    gmapsUrl:
      "https://maps.app.goo.gl/13qziwxprYgy7VVr5",
    waMensaje:
      "Hola Óptica Loja, me comunico por la Sucursal Lomas Visión en la 24 de Mayo y Eguiguren.",
    whatsapp: "593987901678",
  },
  {
    id: "sucursal-nueva-centro",
    numero: 3,
    tipo: "proximamente",
    badgeTipo: "Próxima Apertura",
    nombre: "Nueva Sucursal Centro",
    tituloLista: "Nueva Sede Centro (10 de Agosto)",
    direccion: "Calle 10 de Agosto, entre Juan José Peña y 24 de Mayo",
    referencia: "Sector comercial central, con tecnología alemana ZEISS",
    imagen: "/home/local-nueva-sede.webp",
    imagenAlt: "Instalaciones de la nueva sucursal de Óptica Loja en el centro",
    pinLeft: "64%",
    pinTop: "62%",
    rating: "Pronto",
    reviewsCount: "Apertura 2026",
    horarioSemana: "Próximamente",
    horarioSabado: "Próximamente",
    gmapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Optica+Loja+Ecuador",
    waMensaje:
      "Hola Óptica Loja, quisiera información sobre la apertura de su nueva sucursal en el centro.",
    esProximo: true,
  },
];

// Cada sede usa su propio WhatsApp si lo tiene; si no, el principal.
function waLinkParaLocal(local: LocalInfo) {
  const numero = local.whatsapp || site.whatsapp;
  return `https://api.whatsapp.com/send?phone=${numero}&text=${encodeURIComponent(local.waMensaje)}`;
}

/* ─────────────────────────────────────────────
   COMPONENTE PRINCIPAL
───────────────────────────────────────────── */
export function LocalesSection() {
  const [activeId, setActiveId] = useState<string>("matriz-10-agosto");
  const carouselRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const rafIdRef = useRef<number | null>(null);

  const localActivo = useMemo(
    () => LOCALES_LISTA.find((l) => l.id === activeId) || LOCALES_LISTA[0],
    [activeId]
  );

  // Sincronizar instantáneamente el swipe del carrusel con la tarjeta activa y el pin del mapa
  const handleScroll = useCallback(() => {
    if (isProgrammaticScrollRef.current) return;

    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }

    rafIdRef.current = requestAnimationFrame(() => {
      const container = carouselRef.current;
      if (!container) return;

      const cards = container.querySelectorAll<HTMLElement>("[data-local-id]");
      if (!cards.length) return;

      const containerRect = container.getBoundingClientRect();
      // Ancla de alineación: punto de inicio del contenedor donde se posiciona la tarjeta activa
      const containerAnchor = containerRect.left + 24;

      let closestId = "";
      let minDistance = Infinity;

      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const distance = Math.abs(cardRect.left - containerAnchor);
        if (distance < minDistance) {
          minDistance = distance;
          closestId = card.getAttribute("data-local-id") || "";
        }
      });

      if (closestId && closestId !== activeId) {
        setActiveId(closestId);
      }
    });
  }, [activeId]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  // Desplazamiento suave al tocar un pin del mapa o un punto indicador
  const scrollToCard = useCallback((id: string) => {
    setActiveId(id);
    const container = carouselRef.current;
    if (!container) return;

    const card = container.querySelector(
      `[data-local-id="${id}"]`
    ) as HTMLElement;
    if (card) {
      isProgrammaticScrollRef.current = true;
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const scrollOffset =
        cardRect.left - containerRect.left + container.scrollLeft - 4;

      container.scrollTo({
        left: scrollOffset,
        behavior: "smooth",
      });

      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 550);
    }
  }, []);

  return (
    <section
      className="section section--paper opti-locales-section"
      id="locales"
      aria-labelledby="t-locales"
    >
      <div className="cr-wrap">
        {/* ── CABECERA DE LA SECCIÓN ── */}
        <div className="opti-locales-header">
          <div className="opti-locales-header__left">
            <span className="opti-cat-eyebrow">+ NUESTROS LOCALES</span>
            <h2 id="t-locales" className="opti-locales-heading">
              Tres locales <span className="opti-highlight">en Loja</span>
            </h2>
          </div>
          <div className="opti-locales-header__right">
            <p className="opti-locales-lead">
              2 sedes activas para tu atención inmediata y 1 próxima apertura.
              Toca cualquier local en el plano interactivo para ver su foto,
              referencias y cómo llegar.
            </p>
          </div>
        </div>

        {/* ── GRID PRINCIPAL: PLANO A LA IZQUIERDA / LISTA A LA DERECHA ── */}
        <div className="opti-locales-grid">
          {/* ════════ COLUMNA 1: PLANO INTERACTIVO Y FOTO ════════ */}
          <div className="opti-locales-mapa-col">
            <div className="opti-plano-card">
              {/* Contenedor del plano con SVG y pines flotantes */}
              <div className="opti-plano-box">
                <svg
                  className="opti-plano-svg"
                  viewBox="0 0 560 380"
                  aria-hidden="true"
                >
                  {/* Fondo blanco puro como la referencia */}
                  <rect width="560" height="380" fill="#ffffff" />

                  {/* Manzanas urbanas (Bloques planos color pastel #edf3fa como la referencia) */}
                  <g className="opti-svg-manzanas" fill="#edf3fa">
                    {/* Fila superior (norte de José Antonio Eguiguren) */}
                    <rect x="12" y="10" width="60" height="78" rx="8" />
                    <rect x="100" y="10" width="154" height="78" rx="8" />
                    <rect x="282" y="10" width="154" height="78" rx="8" />
                    <rect x="464" y="10" width="84" height="78" rx="8" />

                    {/* Fila central (entre José Antonio Eguiguren y 10 de Agosto) */}
                    <rect x="12" y="116" width="60" height="116" rx="8" />
                    <rect x="100" y="116" width="154" height="116" rx="8" />
                    <rect x="282" y="116" width="154" height="116" rx="8" />
                    <rect x="464" y="116" width="84" height="116" rx="8" />

                    {/* Fila inferior (sur de 10 de Agosto) */}
                    <rect x="12" y="260" width="60" height="110" rx="8" />
                    <rect x="100" y="260" width="154" height="110" rx="8" />
                    <rect x="282" y="260" width="154" height="110" rx="8" />
                    <rect x="464" y="260" width="84" height="110" rx="8" />
                  </g>

                  {/* Nombres de las calles en negro pizarra #1e293b con halo protector */}
                  <g className="opti-svg-textos">
                    {/* Calles horizontales */}
                    <text x="177" y="104">JOSÉ ANTONIO EGUIGUREN</text>
                    <text x="359" y="104">JOSÉ ANTONIO EGUIGUREN</text>

                    <text x="177" y="246" className="opti-svg-calle-destacada">
                      10 DE AGOSTO (MATRIZ)
                    </text>
                    <text x="359" y="246" className="opti-svg-calle-destacada">
                      10 DE AGOSTO
                    </text>

                    {/* Calles verticales (que van de bajada) */}
                    <text transform="translate(86 174) rotate(-90)">
                      JOSÉ JOAQUÍN DE OLMEDO
                    </text>
                    <text transform="translate(268 174) rotate(-90)">
                      CALLE JUAN JOSÉ PEÑA
                    </text>
                    <text transform="translate(450 240) rotate(-90)">
                      CALLE 24 DE MAYO
                    </text>
                  </g>

                  {/* Rosa de los vientos / Norte minimalista */}
                  <g className="opti-svg-norte" transform="translate(520 348)">
                    <path d="M0 -12 L4 0 H -4 Z" fill="#0f172a" />
                    <text y="13" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">
                      N
                    </text>
                  </g>
                </svg>

                {/* Pines interactivos posicionados sobre el mapa (Puntero Teardrop estilo gota de mapa) */}
                <div className="opti-pines-layer" id="pines-locales">
                  {LOCALES_LISTA.map((l) => {
                    const isActivo = activeId === l.id;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        className={`opti-pin ${isActivo ? "is-activo" : ""}`}
                        style={{ left: l.pinLeft, top: l.pinTop }}
                        onClick={() => scrollToCard(l.id)}
                        aria-label={`Local ${l.numero}: ${l.nombre}`}
                      >
                        {/* Sombra elíptica y anillo de pulso activo en el suelo */}
                        <span className="opti-pin-ground">
                          <span className="opti-pin-shadow" />
                          {isActivo && <span className="opti-pin-ring" />}
                        </span>

                        {/* Marcador Teardrop idéntico a la referencia */}
                        <svg
                          className="opti-pin-svg"
                          viewBox="0 0 34 44"
                          width="34"
                          height="44"
                          aria-hidden="true"
                        >
                          <path
                            d="M17 44 C 17 44 2 24 2 17 A 15 15 0 1 1 32 17 C 32 24 17 44 17 44 Z"
                            fill={isActivo ? "#0284c7" : "#0f172a"}
                          />
                          <text
                            x="17"
                            y="17"
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#ffffff"
                            fontSize="14"
                            fontWeight="800"
                            fontFamily="var(--font-display), sans-serif"
                          >
                            {l.numero}
                          </text>
                        </svg>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── FOTO SINCRONIZADA DEL LOCAL ACTIVO ── */}
              <figure className="opti-plano-foto" aria-live="polite">
                <div className="opti-plano-foto__media">
                  <Image
                    src={localActivo.imagen}
                    alt={localActivo.imagenAlt}
                    width={600}
                    height={380}
                    className="opti-plano-foto__img"
                    priority={false}
                  />
                  <span className="opti-plano-foto__badge">
                    Local {localActivo.numero} · {localActivo.badgeTipo}
                  </span>
                </div>
                <figcaption className="opti-plano-foto__caption">
                  <div className="opti-plano-foto__title-row">
                    <strong>{localActivo.nombre}</strong>
                    <span className="opti-plano-foto__rating">
                      ★ {localActivo.rating} ({localActivo.reviewsCount})
                    </span>
                  </div>
                  <p className="opti-plano-foto__ref">{localActivo.referencia}</p>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* ════════ COLUMNA 2: LISTA DE LOCALES Y HORARIOS ════════ */}
          <div className="opti-locales-info-col">
            <div
              className="opti-locales-cards-stack"
              ref={carouselRef}
              onScroll={handleScroll}
            >
              {LOCALES_LISTA.map((local) => {
                const isActivo = activeId === local.id;
                return (
                  <article
                    key={local.id}
                    data-local-id={local.id}
                    className={`opti-local-item ${isActivo ? "is-activo" : ""}`}
                    onClick={() => scrollToCard(local.id)}
                    aria-label={`Local ${local.numero}: ${local.nombre}`}
                  >
                    <div className="opti-local-item__thumb">
                      <Image
                        src={local.imagen}
                        alt=""
                        width={140}
                        height={110}
                        className="opti-local-item__thumb-img"
                      />
                      <span className="opti-local-item__number">
                        {local.numero}
                      </span>
                    </div>

                    <div className="opti-local-item__body">
                      <div className="opti-local-item__header-row">
                        <h3 className="opti-local-item__title">
                          {local.tituloLista}
                        </h3>
                        <span
                          className={`opti-local-pill ${
                            local.esProximo
                              ? "opti-local-pill--gold"
                              : "opti-local-pill--blue"
                          }`}
                        >
                          {local.badgeTipo}
                        </span>
                      </div>

                      <p className="opti-local-item__address">
                        📍 {local.direccion}
                      </p>
                      <p className="opti-local-item__ref">{local.referencia}</p>

                      <div className="opti-local-item__meta">
                        {!local.esProximo ? (
                          <>
                            <span className="opti-local-meta-stars">
                              ★ {local.rating} · {local.reviewsCount} reseñas
                            </span>
                            <span className="opti-local-meta-status">
                              <span className="opti-dot-live" /> Abierto ahora
                            </span>
                            <span className="opti-local-meta-sabado">
                              Lun a Sáb {local.horarioSemana}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="opti-local-meta-status opti-local-meta-status--soon">
                              🚧 Adecuación en marcha
                            </span>
                            <span className="opti-local-meta-sabado">
                              Apertura muy pronto
                            </span>
                          </>
                        )}
                      </div>

                      {/* Botones de acción específicos por local */}
                      <div
                        className="opti-local-item__actions"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {!local.esProximo ? (
                          <>
                            <a
                              href={local.gmapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="opti-local-btn opti-local-btn--maps"
                            >
                              <span>Cómo llegar</span>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="7" y1="17" x2="17" y2="7" />
                                <polyline points="7 7 17 7 17 17" />
                              </svg>
                            </a>
                            <a
                              href={waLinkParaLocal(local)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="opti-local-btn opti-local-btn--wa"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.51c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.12-.23-.19-.48-.31" />
                              </svg>
                              <span>WhatsApp</span>
                            </a>
                          </>
                        ) : (
                          <a
                            href={waLinkParaLocal(local)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="opti-local-btn opti-local-btn--wa-full"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.51c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.12-.23-.19-.48-.31" />
                            </svg>
                            <span>Consultar apertura por WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* ── INDICADORES DE SWIPE PARA MÓVIL ── */}
            <div className="opti-carousel-dots" aria-hidden="true">
              {LOCALES_LISTA.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`opti-carousel-dot ${
                    activeId === l.id ? "is-active" : ""
                  }`}
                  onClick={() => scrollToCard(l.id)}
                  aria-label={`Ver local ${l.numero}: ${l.nombre}`}
                  tabIndex={-1}
                />
              ))}
            </div>

            {/* ── CAJA DE HORARIOS GENERAL DE ATENCIÓN ── */}
            <div className="opti-horario-caja">
              <div className="opti-horario-grid">
                <div className="opti-horario-col is-hoy">
                  <span className="opti-horario-dias">Lun a Vie · Hoy</span>
                  <strong className="opti-horario-horas">09:00 – 19:00</strong>
                </div>
                <div className="opti-horario-col">
                  <span className="opti-horario-dias">Sábados</span>
                  <strong className="opti-horario-horas">09:00 – 14:00</strong>
                </div>
                <div className="opti-horario-col">
                  <span className="opti-horario-dias">Domingos</span>
                  <strong className="opti-horario-horas">Cerrado</strong>
                </div>
              </div>

              <div className="opti-horario-footer">
                <div className="opti-horario-status">
                  <span className="opti-dot-live" />
                  <span>
                    <strong>Abierto ahora</strong> · Atención continua de lunes a sábado en Loja
                  </span>
                </div>
                <small className="opti-horario-nota">
                  Los domingos nuestras sedes físicas permanecen cerradas. Para urgencias oftalmológicas, comunícate por WhatsApp.
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocalesSection;
