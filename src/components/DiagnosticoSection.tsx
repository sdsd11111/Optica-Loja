"use client";

import { useState } from "react";
import Image from "next/image";
import { waLink } from "@/lib/site";

interface Equipo {
  id: string;
  tabLabel: string;
  tabTag: string;
  imagen: string;
  nombre: string;
  subtitulo: string;
  categoria: string;
  color: string;
  descripcion: string;
  descripcionCorta: string; // Versión concisa para móviles
  detectaTitulo: string;
  detectaItems: string[];
  duracionCorta: string;
  especialista: {
    nombre: string;
    titulo: string;
    badge: string;
    avatar: string;
  };
  waMensaje: string;
}

const EQUIPOS: Equipo[] = [
  {
    id: "pentacam",
    tabLabel: "Pentacam® 3D",
    tabTag: "Córnea",
    imagen: "/home/equipo-pentacam.webp",
    nombre: "Pentacam® HR",
    subtitulo: "Tomografía corneal 3D y análisis de segmento anterior",
    categoria: "Córnea & Cirugía Refractiva",
    color: "#0284c7",
    descripcion:
      "Captura un mapa tridimensional completo de la córnea en segundos mediante una cámara rotacional Scheimpflug. Mide con precisión microscópica la curvatura, elevación y espesor corneal de borde a borde.",
    descripcionCorta:
      "Escaneo 3D de alta precisión que mapea la córnea en segundos para detectar irregularidades y evaluar candidatos a cirugía.",
    detectaTitulo: "¿Para qué sirve y cuándo lo necesitas?",
    detectaItems: [
      "Detección precoz de Queratocono (incluso antes de notar síntomas visuales).",
      "Estudio indispensable previo a cirugía refractiva láser o implante de ICL.",
      "Diagnóstico de ectasias, adelgazamientos e irregularidades corneales.",
      "Seguimiento de trasplantes y adaptación de lentes de contacto especiales.",
    ],
    duracionCorta: "5 a 8 min · Sin dolor",
    especialista: {
      nombre: "Opt. Fernando Lomas",
      titulo: "Optometrista · Especialista en diagnóstico corneal y contactología",
      badge: "Diagnóstico corneal",
      avatar: "👨‍⚕️",
    },
    waMensaje:
      "Hola Óptica Loja, deseo agendar un estudio de Pentacam (tomografía corneal).",
  },
  {
    id: "oct",
    tabLabel: "OCT Retina",
    tabTag: "Retina & Glaucoma",
    imagen: "/home/equipo-oct.webp",
    nombre: "OCT (Tomografía de Coherencia Óptica)",
    subtitulo: "Escaneo microscópico en capas de retina y nervio óptico",
    categoria: "Retina & Nervio Óptico",
    color: "#6366f1",
    descripcion:
      "Funciona como una ecografía de luz de ultra alta resolución. Permite ver el interior de la retina y el nervio óptico corte por corte a nivel celular, sin invadir el ojo ni causar molestias.",
    descripcionCorta:
      "Cortes tomográficos microscópicos de retina y nervio óptico para detectar glaucoma y afecciones maculares a tiempo.",
    detectaTitulo: "¿Para qué sirve y cuándo lo necesitas?",
    detectaItems: [
      "Diagnóstico temprano de Glaucoma (mide el grosor de fibras nerviosas).",
      "Degeneración Macular Asociada a la Edad (DMAE seca o húmeda).",
      "Edema macular en pacientes con diabetes o hipertensión arterial.",
      "Agujeros maculares, membranas epirretinianas y tracciones vítreas.",
    ],
    duracionCorta: "8 a 10 min · No invasivo",
    especialista: {
      nombre: "Dra. Rosemary Guamán",
      titulo: "Médico Oftalmóloga · Especialista en Glaucoma · +25 años de trayectoria",
      badge: "Glaucomatóloga",
      avatar: "👩‍⚕️",
    },
    waMensaje:
      "Hola Óptica Loja, deseo agendar un estudio de OCT (tomografía de retina/nervio óptico).",
  },
  {
    id: "campimetria",
    tabLabel: "Campimetría",
    tabTag: "Campo visual",
    imagen: "/home/equipo-campimetria.webp",
    nombre: "Campimetría Computarizada",
    subtitulo: "Mapeo perimétrico automatizado de la visión periférica",
    categoria: "Campo Visual & Neuro-oftalmología",
    color: "#059669",
    descripcion:
      "Evalúa minuciosamente el campo visual periférico y central mediante estímulos luminosos controlados por computadora. Detecta pérdidas de visión que el paciente no percibe en su vida diaria.",
    descripcionCorta:
      "Examen interactivo computarizado que mapea el alcance de la visión lateral y detecta puntos ciegos por glaucoma o daño neurológico.",
    detectaTitulo: "¿Para qué sirve y cuándo lo necesitas?",
    detectaItems: [
      "Pérdidas de visión periférica por daño glaucomatoso progresivo.",
      "Lesiones y compresiones en la vía óptica o el nervio óptico.",
      "Secuelas de eventos cerebrovasculares (ACV) y problemas neurológicos.",
      "Controles periódicos de toxicidad por fármacos (como cloroquina).",
    ],
    duracionCorta: "15 a 20 min · Indoloro",
    especialista: {
      nombre: "Dra. Rosemary Guamán",
      titulo: "Médico Oftalmóloga · Especialista en Glaucoma · +25 años de trayectoria",
      badge: "Glaucomatóloga",
      avatar: "👩‍⚕️",
    },
    waMensaje:
      "Hola Óptica Loja, deseo agendar un examen de Campimetría computarizada.",
  },
  {
    id: "retinografia",
    tabLabel: "Retinografía",
    tabTag: "Fondo de ojo",
    imagen: "/home/equipo-retinografia.webp",
    nombre: "Retinografía Digital",
    subtitulo: "Fotografía de alta definición del fondo ocular",
    categoria: "Fondo de Ojo & Vascular",
    color: "#d97706",
    descripcion:
      "Fotografía digital en color de alta resolución que documenta el fondo de ojo: retina, papila óptica, mácula y vasos sanguíneos. Crea un archivo fotográfico médico para comparar la evolución con el tiempo.",
    descripcionCorta:
      "Fotografía clínica de ultra alta definición para documentar la retina, vasos sanguíneos y vigilar diabetes o hipertensión.",
    detectaTitulo: "¿Para qué sirve y cuándo lo necesitas?",
    detectaItems: [
      "Retinopatía diabética: hemorragias, microaneurismas y exudados.",
      "Retinopatía hipertensiva y estrechamiento arteriolar.",
      "Névos (lunares) coroideos y sospecha de tumores intraoculares.",
      "Historial visual comparativo año a año para pacientes crónicos.",
    ],
    duracionCorta: "5 min · Fotografía digital",
    especialista: {
      nombre: "Dr. Víctor Lomas",
      titulo: "Médico Oftalmólogo · Especialista en Retina y Cirugía Vitreorretiniana",
      badge: "Retinólogo",
      avatar: "👨‍⚕️",
    },
    waMensaje:
      "Hola Óptica Loja, deseo agendar una Retinografía digital de fondo de ojo.",
  },
  {
    id: "biometria",
    tabLabel: "Cálculo LIO",
    tabTag: "Pre-catarata",
    imagen: "/home/equipo-pentacam.webp",
    nombre: "Cálculo de Lente Intraocular",
    subtitulo: "Biometría óptica de precisión para cirugía de catarata",
    categoria: "Pre-quirúrgico de Catarata",
    color: "#dc2626",
    descripcion:
      "Medición de alta exactitud de las dimensiones del ojo (longitud axial, profundidad de cámara y poder corneal) para calcular con precisión la graduación del lente que sustituirá a la catarata.",
    descripcionCorta:
      "Medición milimétrica del ojo que calcula la graduación exacta del lente intraocular para una visión perfecta tras operar catarata.",
    detectaTitulo: "¿Para qué sirve y cuándo lo necesitas?",
    detectaItems: [
      "Cálculo exacto del poder dióptrico del lente intraocular a implantar.",
      "Selección óptima de lentes monofocales, tóricos o multifocales.",
      "Evita graduaciones residuales no deseadas después de la cirugía.",
      "Estudio obligatorio previo a cualquier cirugía moderna de catarata.",
    ],
    duracionCorta: "10 min · Medición óptica láser",
    especialista: {
      nombre: "Dr. Víctor Lomas",
      titulo: "Médico Oftalmólogo · Retinólogo y Cirujano de Catarata",
      badge: "Cirujano de catarata",
      avatar: "👨‍⚕️",
    },
    waMensaje:
      "Hola Óptica Loja, deseo consultar sobre el cálculo de lente intraocular para cirugía de catarata.",
  },
  {
    id: "yag-laser",
    tabLabel: "YAG Láser",
    tabTag: "Tratamiento",
    imagen: "/images/Home/servicio-oftalmologico.jpg",
    nombre: "YAG Láser (Capsulotomía)",
    subtitulo: "Tratamiento ambulatorio para la cápsula opacificada post-catarata",
    categoria: "Tratamiento Láser Ambulatorio",
    color: "#4f46e5",
    descripcion:
      "Procedimiento en consultorio mediante pulsos de láser que limpia la membrana natural detrás del lente intraocular cuando se opaca con el tiempo ('catarata secundaria'), devolviendo la visión nítida en minutos.",
    descripcionCorta:
      "Tratamiento láser de 5 minutos en consultorio para limpiar el lente post-catarata y recuperar la nitidez visual sin cirugía.",
    detectaTitulo: "¿Para qué sirve y cuándo lo necesitas?",
    detectaItems: [
      "Pérdida paulatina de visión meses o años después de operarse de catarata.",
      "Sensación de 'visión nublada o con telaraña' en ojos ya intervenidos.",
      "Procedimiento ambulatorio: sin quirófano, sin incisiones y sin puntos.",
      "Recuperación visual inmediata al salir de la consulta.",
    ],
    duracionCorta: "5 min · Procedimiento ambulatorio",
    especialista: {
      nombre: "Dr. Víctor Lomas",
      titulo: "Médico Oftalmólogo · Retinólogo y Cirujano Ocular",
      badge: "Cirujano ocular",
      avatar: "👨‍⚕️",
    },
    waMensaje:
      "Hola Óptica Loja, deseo información sobre el tratamiento con YAG Láser (capsulotomía).",
  },
];

export function DiagnosticoSection() {
  const [activo, setActivo] = useState(0);
  const [expandidoMobile, setExpandidoMobile] = useState(false);
  const eq = EQUIPOS[activo];

  const handleSelectTab = (index: number) => {
    setActivo(index);
    setExpandidoMobile(false);
  };

  const handlePrev = () => {
    setActivo((prev) => (prev > 0 ? prev - 1 : EQUIPOS.length - 1));
    setExpandidoMobile(false);
  };

  const handleNext = () => {
    setActivo((prev) => (prev < EQUIPOS.length - 1 ? prev + 1 : 0));
    setExpandidoMobile(false);
  };

  return (
    <section
      className="section diag-clean-section"
      id="diagnostico-oftalmologico"
      aria-labelledby="diag-head-title"
    >
      {/* ── FONDO PARALLAX VENTANA FIJA (CLIP-PATH NATIVO GPU) ── */}
      <div className="diag-parallax-fixed-bg" aria-hidden="true">
        <Image
          src="/home/diagnostico-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="diag-parallax-fixed-img"
          priority={false}
        />
        <div className="diag-parallax-scrim" />
      </div>

      <div className="cr-wrap diag-content-wrap">
        {/* Cabecera limpia inspirada en Opti+ */}
        <div className="diag-clean-head" data-reveal="up">
          <span className="diag-clean-rotulo">
            + TECNOLOGÍA CLÍNICA & DIAGNÓSTICO
          </span>
          <h2 id="diag-head-title" className="diag-clean-title">
            Diagnóstico oftalmológico{" "}
            <span className="diag-clean-title-blue">de alta precisión</span>
          </h2>
          <p className="diag-clean-lead">
            Los mismos equipos de centros especializados de tercer nivel, en el
            centro de Loja. Selecciona un estudio para conocer qué analiza y cuándo
            se indica.
          </p>
        </div>

        {/* Barra de Tabs limpia con miniaturas y aviso de deslizar en móvil */}
        <div className="diag-tabs-outer" data-reveal="up">
          <div className="diag-mobile-scroll-hint" aria-hidden="true">
            <span>Desliza para ver más equipos</span>
            <span className="diag-scroll-arrow">→</span>
          </div>

          <div className="diag-tabs-scroll-wrap">
            <div
              className="diag-tabs-bar"
              role="tablist"
              aria-label="Equipos de diagnóstico oftalmológico"
            >
            {EQUIPOS.map((item, index) => {
              const isSelected = index === activo;
              return (
                <button
                  key={item.id}
                  role="tab"
                  id={`diag-tab-${item.id}`}
                  aria-selected={isSelected}
                  aria-controls={`diag-panel-${item.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectTab(index)}
                  className={`diag-tab-btn ${isSelected ? "diag-tab-btn--active" : ""}`}
                >
                  <div className="diag-tab-btn__thumb">
                    <Image
                      src={item.imagen}
                      alt={item.tabLabel}
                      width={38}
                      height={38}
                      className="diag-tab-btn__img"
                    />
                  </div>
                  <div className="diag-tab-btn__text">
                    <span className="diag-tab-btn__name">{item.tabLabel}</span>
                    <span className="diag-tab-btn__tag">{item.tabTag}</span>
                  </div>
                  {isSelected && <span className="diag-tab-btn__indicator" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

        {/* Panel protagonista balanceado orgánicamente */}
        <div
          className="diag-viewer-card"
          role="tabpanel"
          id={`diag-panel-${eq.id}`}
          aria-labelledby={`diag-tab-${eq.id}`}
          data-reveal="fade"
        >
          <div className="diag-viewer-grid">
            {/* Columna Izquierda: Información clínica directa */}
            <div className="diag-viewer-info">
              {/* Header de la columna */}
              <div className="diag-viewer-header">
                <span
                  className="diag-viewer-pill"
                  style={{
                    color: eq.color,
                    borderColor: `${eq.color}33`,
                    backgroundColor: `${eq.color}10`,
                  }}
                >
                  {eq.categoria}
                </span>
                <span className="diag-viewer-step">
                  Estudio {activo + 1} de {EQUIPOS.length}
                </span>
              </div>

              <h3 className="diag-viewer-name">{eq.nombre}</h3>
              <p className="diag-viewer-sub">{eq.subtitulo}</p>

              {/* Descripción */}
              <p className="diag-viewer-desc diag-desc--desktop">{eq.descripcion}</p>
              <p className="diag-viewer-desc diag-desc--mobile">{eq.descripcionCorta}</p>

              {/* Qué detecta */}
              <div className="diag-viewer-detecta">
                <h4 className="diag-viewer-detecta-title">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={eq.color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {eq.detectaTitulo}
                </h4>

                <ul className="diag-viewer-detecta-list">
                  {eq.detectaItems.map((item, idx) => {
                    const isHiddenOnMobile = !expandidoMobile && idx >= 2;
                    return (
                      <li
                        key={idx}
                        className={`diag-viewer-detecta-item ${
                          isHiddenOnMobile ? "diag-item--mobile-hidden" : ""
                        }`}
                      >
                        <svg
                          className="diag-check-icon"
                          width="16"
                          height="16"
                          viewBox="0 0 20 20"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle cx="10" cy="10" r="9" fill="#e0f2fe" />
                          <path
                            d="M6 10l3 3 5-5"
                            stroke="#0284c7"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>

                {/* Botón expandir en móvil */}
                <button
                  type="button"
                  onClick={() => setExpandidoMobile(!expandidoMobile)}
                  className="diag-mobile-expand-btn"
                >
                  {expandidoMobile
                    ? "▲ Ver menos indicaciones"
                    : `+ Ver más indicaciones (${eq.detectaItems.length - 2} adicionales) ▾`}
                </button>
              </div>

              {/* Perfil del Especialista: Flujo natural sin huecos vacíos */}
              <div className="diag-specialist-card">
                <div className="diag-specialist-avatar">{eq.especialista.avatar}</div>
                <div className="diag-specialist-details">
                  <div className="diag-specialist-header">
                    <strong className="diag-specialist-name">
                      {eq.especialista.nombre}
                    </strong>
                    <span className="diag-specialist-badge">
                      {eq.especialista.badge}
                    </span>
                  </div>
                  <p className="diag-specialist-title">
                    {eq.especialista.titulo}
                  </p>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Imagen destacada + Botón de acción directo */}
            <div className="diag-viewer-aside">
              <div className="diag-media-card">
                {/* Imagen del equipo */}
                <div className="diag-fact-image-wrap">
                  <Image
                    src={eq.imagen}
                    alt={`Equipo: ${eq.nombre}`}
                    width={520}
                    height={320}
                    className="diag-fact-image"
                    loading="lazy"
                  />
                  <div className="diag-fact-image-badge">
                    <span>{eq.tabLabel} · Matriz Centro</span>
                  </div>
                </div>

                {/* Micro-fila informativa elegante */}
                <div className="diag-media-meta">
                  <span className="diag-media-meta-tag">⏱️ {eq.duracionCorta}</span>
                  <span className="diag-media-meta-tag">📍 Centro de Loja</span>
                </div>

                {/* Botón WhatsApp Principal */}
                <a
                  className="diag-cta-btn"
                  href={waLink(eq.waMensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.42-.101.825z" />
                  </svg>
                  <span>Agendar {eq.tabLabel}</span>
                </a>

                <p className="diag-note">
                  🔒 Confirmación directa con Óptica Loja. Sin cargos anticipados.
                </p>
              </div>
            </div>
          </div>

          {/* Navegación inferior unificada */}
          <div className="diag-nav-controls">
            <button
              type="button"
              onClick={handlePrev}
              className="diag-nav-btn"
              aria-label="Estudio anterior"
            >
              ← Anterior
            </button>
            <div className="diag-nav-dots" aria-hidden="true">
              {EQUIPOS.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => handleSelectTab(dotIdx)}
                  className={`diag-nav-dot ${dotIdx === activo ? "diag-nav-dot--active" : ""}`}
                  aria-label={`Ver equipo ${dotIdx + 1}`}
                  tabIndex={-1}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="diag-nav-btn"
              aria-label="Siguiente estudio"
            >
              Siguiente →
            </button>
          </div>
        </div>

        {/* Micro-banner de orientación al paciente */}
        <div className="diag-bottom-strip" data-reveal="up">
          <div className="diag-bottom-strip__text">
            <strong>¿No tienes claro cuál examen necesitas?</strong>
            <span>
              En tu consulta inicial de optometría ($15 o gratis con lentes) el especialista evalúa tu visión e indica con precisión si requieres algún estudio adicional.
            </span>
          </div>
          <a
            className="diag-bottom-strip__link"
            href={waLink("Hola Óptica Loja, deseo una consulta para saber qué examen de la vista necesito.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 Orientarme por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
