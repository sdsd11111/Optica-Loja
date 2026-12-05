"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { HeroSchedulePill } from "@/components/HeroSchedulePill";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

type CirugiaItem = {
  id: string;
  badge: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  detalles: string[];
  recuperacion: string;
  diagnostico: string;
  imagen: string;
  imagenAlt: string;
};

const CIRUGIAS: CirugiaItem[] = [
  {
    id: "pterigion",
    badge: "Microcirugía Conjuntival",
    titulo: "Cirugía de Pterigión",
    subtitulo: "Resección con autoinjerto conjuntival de mínima recurrencia",
    descripcion:
      "Eliminación del tejido carnoso que avanza sobre la córnea, protegiendo la estética ocular y evitando el astigmatismo inducido.",
    detalles: [
      "Anestesia tópica local sin dolor",
      "Técnica con autoinjerto conjuntival",
      "Procedimiento ambulatorio de corta duración",
    ],
    recuperacion: "Retorno progresivo a actividades en pocos días con protección UV.",
    diagnostico: "Evaluación con biomicroscopía y topografía corneal.",
    imagen: "/centro-oftalmologico/consulta-oftalmologica.webp",
    imagenAlt: "Evaluación oftalmológica para cirugía de pterigión en Óptica Loja",
  },
  {
    id: "yag-glaucoma",
    badge: "Láser Terapéutico",
    titulo: "YAG Láser para Glaucoma",
    subtitulo: "Iridotomía y capsulotomía láser de alta precisión",
    descripcion:
      "Procedimiento ambulatorio no invasivo para regular la presión intraocular en glaucoma de ángulo estrecho y tratar opacidad capsular.",
    detalles: [
      "Sin incisiones ni suturas en quirófano",
      "Aplicación rápida en consulta especializada",
      "Control inmediato de la presión intraocular",
    ],
    recuperacion: "Reincorporación inmediata el mismo día con gotas antiinflamatorias.",
    diagnostico: "OCT de nervio óptico, gonioscopía y campimetría Humphrey.",
    imagen: "/diagnostico-oftalmologico/equipo-yag-laser.webp",
    imagenAlt: "Equipo YAG Láser para tratamiento de glaucoma en Óptica Loja",
  },
  {
    id: "crosslinking",
    badge: "Estabilización Corneal",
    titulo: "Cirugía de Queratocono / Crosslinking",
    subtitulo: "Refuerzo de fibras de colágeno corneal con riboflavina y luz UV",
    descripcion:
      "Tratamiento diseñado para detener la progresión del queratocono, fortaleciendo la estructura de la córnea y preservando la visión.",
    detalles: [
      "Frena el adelgazamiento y deformación corneal",
      "Combinación de riboflavina (vitamina B2) y radiación UV-A controlada",
      "Evita o retrasa la necesidad de trasplante corneal",
    ],
    recuperacion: "Uso de lente de contacto terapéutico los primeros días bajo control médico.",
    diagnostico: "Tomografía corneal Pentacam HR 3D y paquimetría.",
    imagen: "/home/equipo-pentacam.webp",
    imagenAlt: "Tomografía corneal Pentacam HR para diagnóstico y crosslinking de queratocono",
  },
  {
    id: "excimer",
    badge: "Cirugía Refractiva",
    titulo: "Excímer Láser (para quitar los lentes)",
    subtitulo: "Corrección visual de precisión para dejar de usar lentes",
    descripcion:
      "Moldeado láser de la córnea para corregir miopía, hipermetropía y astigmatismo, logrando independencia de gafas en pacientes candidatos.",
    detalles: [
      "Ablación personalizada según mapa corneal",
      "Procedimiento bilateral rápido y ambulatorio",
      "Alta predictibilidad visual tras valoración previa",
    ],
    recuperacion: "Recuperación visual rápida en las primeras 24 a 72 horas.",
    diagnostico: "Pentacam HR obligatorio para descartar queratocono subclínico.",
    imagen: "/centro-oftalmologico/quirofano-cirugia-ocular.webp",
    imagenAlt: "Quirófano oftalmológico para cirugía refractiva Excímer Láser",
  },
];

export function CirugiaOcularView() {
  const [selectedId, setSelectedId] = useState<string>("pterigion");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedCirugia = CIRUGIAS.find((c) => c.id === selectedId) ?? CIRUGIAS[0];

  const faqs = [
    {
      q: "¿Qué exámenes necesito antes de una cirugía ocular?",
      a: "Dependiendo del procedimiento, realizamos tomografía corneal Pentacam HR, OCT de mácula/nervio óptico o biometría ocular en nuestra misma sede antes de programar.",
    },
    {
      q: "¿La cirugía de catarata por facoemulsificación requiere hospitalización?",
      a: "No. Es un procedimiento ambulatorio con microincisión y ultrasonido de alta precisión; el paciente regresa a su domicilio el mismo día.",
    },
    {
      q: "¿Todos los pacientes son candidatos a Excimer Láser?",
      a: "No siempre. Es indispensable realizar primero un Pentacam HR y valoración oftalmológica completa para confirmar espesor y estabilidad corneal.",
    },
  ];

  return (
    <div className="co-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Centro Oftalmológico", path: "/centro-oftalmologico-loja" },
          { name: "Cirugía Ocular", path: "/cirugia-ocular-loja" },
        ])}
      />
      <JsonLd data={faqSchema(faqs)} />

      {/* ─── 1. HERO CLÍNICO ─── */}
      <section className="bv-hero">
        <div className="wrap">
          <div className="bv-hero__grid">
            <div className="bv-hero__content hero-enter-stagger">
              <div className="bv-hero__badges">
                <span className="badge-surgery">
                  <span className="dot-pulse" /> Quirófano Propio en Loja
                </span>
                <span className="badge-badge">Microcirugía & Láser Oftálmico</span>
              </div>

              <h1 className="bv-hero__title">
                Cirugía Ocular <span className="text-cyan">de Alta Precisión</span>
              </h1>

              <p className="bv-hero__lead">
                Cataratas, carnosidad (pterigión), glaucoma, queratocono y cirugía láser en quirófano propio.
              </p>

              <div className="bv-hero__actions">
                <button
                  type="button"
                  className="btn btn--primary bv-hero__btn"
                  onClick={() => window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"))}
                >
                  <span>Agendar Valoración Quirúrgica</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <Link href="/diagnostico-oftalmologico-loja" className="btn btn--outline">
                  <span>Ver Diagnóstico Pre-Quirúrgico →</span>
                </Link>
              </div>

              <HeroSchedulePill />
            </div>

            <div className="bv-hero__media">
              <div className="bv-hero__card-image">
                <img
                  src={heroSrc("/centro-oftalmologico/quirofano-cirugia-ocular")}
                  srcSet={heroSrcSet("/centro-oftalmologico/quirofano-cirugia-ocular")}
                  sizes={SERVICE_HERO_SIZES}
                  alt="Quirófano oftalmológico de alta precisión en Óptica Loja"
                  className="bv-hero__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. DESTACADO: CIRUGÍA DE CATARATA (FACOEMULSIFICACIÓN + VIDEO) ─── */}
      <section className="section" data-reveal="up" style={{ paddingBlock: "4.5rem" }}>
        <div className="wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2.5rem",
              alignItems: "center",
              background: "var(--surface, #ffffff)",
              border: "1px solid var(--border, rgba(15, 23, 42, 0.1))",
              borderRadius: "20px",
              padding: "2rem",
              boxShadow: "0 16px 40px rgba(15, 23, 42, 0.06)",
            }}
          >
            <div>
              <span className="badge-badge" style={{ marginBottom: "0.75rem", display: "inline-block" }}>
                Procedimiento Principal
              </span>
              <h2 style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.1rem)", marginBottom: "0.75rem", lineHeight: 1.2 }}>
                Cirugía de Catarata por Facoemulsificación
              </h2>
              <p style={{ color: "var(--muted, #475569)", lineHeight: 1.65, marginBottom: "1.25rem" }}>
                Técnica moderna de microincisión que utiliza ultrasonido para fragmentar y aspirar el cristalino opaco, reemplazándolo por un lente intraocular (LIO) plegable de alta calidad óptica.
              </p>
              <ul style={{ display: "grid", gap: "0.6rem", marginBottom: "1.5rem", paddingLeft: "1.1rem", color: "var(--ink, #0f172a)" }}>
                <li>Microincisión sin suturas y recuperación visual rápida.</li>
                <li>Cálculo biométrico previo para máxima precisión refractiva.</li>
                <li>Procedimiento ambulatorio seguro en quirófano propio.</li>
              </ul>
              <a
                className="btn btn--primary"
                href={waLink("Hola Óptica Loja, deseo información sobre Cirugía de Catarata por Facoemulsificación.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por Catarata
              </a>
            </div>

            <div>
              <div
                style={{
                  position: "relative",
                  borderRadius: "16px",
                  overflow: "hidden",
                  background: "#0b1324",
                  aspectRatio: "16 / 9",
                  border: "1px solid rgba(14, 165, 233, 0.25)",
                }}
              >
                <video
                  controls
                  preload="metadata"
                  poster="/images/Home/servicio-oftalmologico.jpg"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                >
                  <source src="/videos/facoemulsificacion-catarata.mp4" type="video/mp4" />
                  Tu navegador no soporta la reproducción de video HTML5.
                </video>
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--muted, #64748b)", marginTop: "0.65rem", textAlign: "center" }}>
                Video explicativo: cómo funciona la facoemulsificación de catarata.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. CATÁLOGO INTERACTIVO DE CIRUGÍAS ─── */}
      <section className="section" data-reveal="up" id="procedimientos" style={{ paddingBlock: "3.5rem", background: "var(--surface-alt, #f8fafc)" }}>
        <div className="wrap">
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 2.5rem" }}>
            <h2 style={{ fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)", marginBottom: "0.65rem" }}>
              Procedimientos Quirúrgicos y Láser
            </h2>
            <p style={{ color: "var(--muted, #475569)" }}>
              Selecciona cada procedimiento para revisar sus indicaciones, recuperación y respaldo diagnóstico.
            </p>
          </div>

          <div className="co-tabs-grid">
            {CIRUGIAS.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`co-proc-tab ${active ? "btn btn--primary" : "btn btn--outline"}`}
                >
                  {item.titulo}
                </button>
              );
            })}
          </div>

          <div className="co-proc-card">
            <div className="co-proc-grid">
              <div>
                <span className="badge-badge" style={{ marginBottom: "0.75rem", display: "inline-block" }}>
                  {selectedCirugia.badge}
                </span>
                <h3 style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.6rem)", marginBottom: "0.35rem" }}>{selectedCirugia.titulo}</h3>
                <p style={{ color: "var(--accent, #0284c7)", fontWeight: 600, marginBottom: "1rem" }}>
                  {selectedCirugia.subtitulo}
                </p>
                <p style={{ color: "var(--muted, #475569)", lineHeight: 1.65, marginBottom: "1.25rem" }}>
                  {selectedCirugia.descripcion}
                </p>
              </div>
              <div className="co-proc-media">
                <img
                  src={selectedCirugia.imagen}
                  alt={selectedCirugia.imagenAlt}
                  className="co-proc-img"
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ background: "#f8fafc", padding: "1rem", borderRadius: "12px" }}>
                <strong style={{ display: "block", marginBottom: "0.4rem" }}>Beneficios clave</strong>
                <ul style={{ paddingLeft: "1.1rem", margin: 0, display: "grid", gap: "0.35rem", fontSize: "0.92rem" }}>
                  {selectedCirugia.detalles.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div style={{ background: "#f8fafc", padding: "1rem", borderRadius: "12px" }}>
                <strong style={{ display: "block", marginBottom: "0.4rem" }}>Recuperación</strong>
                <p style={{ margin: 0, fontSize: "0.92rem", color: "#475569" }}>{selectedCirugia.recuperacion}</p>
                <strong style={{ display: "block", marginTop: "0.85rem", marginBottom: "0.35rem" }}>Respaldo diagnóstico</strong>
                <p style={{ margin: 0, fontSize: "0.92rem", color: "#475569" }}>{selectedCirugia.diagnostico}</p>
              </div>
            </div>

            <a
              className="btn btn--primary"
              href={waLink(`Hola Óptica Loja, deseo agendar valoración para ${selectedCirugia.titulo}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar valoración para {selectedCirugia.titulo}
            </a>
          </div>
        </div>
      </section>

      {/* ─── 4. PREGUNTAS FRECUENTES ─── */}
      <section className="section" data-reveal="up" style={{ paddingBlock: "3.5rem" }}>
        <div className="wrap" style={{ maxWidth: "820px" }}>
          <h2 style={{ fontSize: "1.75rem", marginBottom: "1.5rem", textAlign: "center" }}>
            Preguntas frecuentes sobre Cirugía Ocular
          </h2>
          <div style={{ display: "grid", gap: "0.85rem" }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  style={{
                    border: "1px solid rgba(15, 23, 42, 0.1)",
                    borderRadius: "12px",
                    padding: "1rem 1.25rem",
                    background: "#fff",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      background: "none",
                      border: "none",
                      padding: 0,
                      fontWeight: 600,
                      fontSize: "1rem",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>{faq.q}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <p style={{ marginTop: "0.75rem", marginBottom: 0, color: "#475569", lineHeight: 1.6 }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 5. ECOSISTEMA CLÍNICO + CTA (INTERLINKING) ─── */}
      <section className="ev-hub-section" data-reveal="up" style={{ background: "var(--surface-alt, #f8fafc)" }}>
        <div className="wrap">
          <div className="ev-hub-grid">
            {/* Columna Izquierda: Circuito Clínico */}
            <div className="ev-hub-col ev-hub-col--eco">
              <span className="eyebrow-accent">
                <span className="dot-pulse" /> CIRCUITO CLÍNICO CONECTADO
              </span>
              <h2 className="ev-hub__title">
                Servicios médicos conectados con tu cirugía
              </h2>
              <p className="ev-hub__desc">
                Desde el diagnóstico pre-quirúrgico hasta tu control visual post-operatorio en la misma sede.
              </p>

              <div className="ecosystem-swipe-notice">
                <span>👉 Desliza para ver los servicios conectados →</span>
              </div>

              <div className="ev-ecosystem__grid">
                <Link href="/diagnostico-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/Home/servicio-oftalmologico.jpg"
                      alt="Diagnóstico oftalmológico tecnológico Pentacam y OCT"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Pre-Quirúrgico</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Estudios previos</span>
                    <h3 className="ev-eco-card__title">Diagnóstico Tecnológico</h3>
                    <p className="ev-eco-card__text">
                      Pentacam HR, OCT macular y biometría ocular antes de tu cirugía.
                    </p>
                    <span className="ev-eco-card__action">Ver diagnóstico →</span>
                  </div>
                </Link>

                <Link href="/centro-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/centro-oftalmologico/consulta-oftalmologica.webp"
                      alt="Consulta y atención oftalmológica en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Oftalmología</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Valoración médica</span>
                    <h3 className="ev-eco-card__title">Consulta Oftalmológica</h3>
                    <p className="ev-eco-card__text">
                      Evaluación integral de catarata, glaucoma, retina y córnea.
                    </p>
                    <span className="ev-eco-card__action">Ver consulta →</span>
                  </div>
                </Link>

                <Link href="/examen-visual-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/Home/servicio-examen.jpg"
                      alt="Examen visual computarizado en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Control Visual</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Seguimiento</span>
                    <h3 className="ev-eco-card__title">Examen Computarizado</h3>
                    <p className="ev-eco-card__text">
                      Medición precisa de tu agudeza visual antes y después del procedimiento.
                    </p>
                    <span className="ev-eco-card__action">Ver examen visual →</span>
                  </div>
                </Link>

                <Link href="/lentes-zeiss-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/Home/servicio-lentes-zeiss.jpg"
                      alt="Lentes ZEISS con protección UV en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Protección UV</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Post-operatorio</span>
                    <h3 className="ev-eco-card__title">Lunas ZEISS</h3>
                    <p className="ev-eco-card__text">
                      Protección UV y filtros de alta claridad tras cirugía de pterigión o catarata.
                    </p>
                    <span className="ev-eco-card__action">Ver lunas ZEISS →</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta CTA WhatsApp Nivelada */}
            <div className="ev-hub-col ev-hub-col--cta">
              <div className="ev-cta__card">
                <span className="eyebrow-accent">
                  <span className="dot-pulse" /> MATRIZ 10 DE AGOSTO
                </span>
                <h2 className="ev-cta__title">
                  Recupera tu visión con seguridad quirúrgica
                </h2>
                <p className="ev-cta__desc">
                  Agenda tu valoración pre-quirúrgica en Óptica Loja. Contamos con quirófano propio, equipo oftalmológico especializado y seguimiento post-operatorio completo.
                </p>

                <div className="ev-cta__buttons">
                  <a
                    className="btn btn--primary btn--lg btn--full"
                    href={waLink("Hola Óptica Loja, deseo agendar valoración para Cirugía Ocular.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Agendar Valoración por WhatsApp</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <a href="#procedimientos" className="btn btn--outline btn--full">
                    Explorar Procedimientos Quirúrgicos
                  </a>
                </div>

                <div className="ev-cta__trust-note">
                  <span>✓ Quirófano oftalmológico propio en Loja</span>
                  <span>✓ Diagnóstico pre-quirúrgico en la misma sede</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .co-tabs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.65rem;
          margin-bottom: 1.75rem;
          max-width: 960px;
          margin-inline: auto;
        }
        @media (min-width: 900px) {
          .co-tabs-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 0.75rem;
          }
        }
        .co-proc-tab {
          cursor: pointer;
          text-align: center;
          justify-content: center;
          font-size: 0.85rem;
          padding: 0.65rem 0.75rem;
          line-height: 1.25;
        }
        .co-proc-tab.btn--primary,
        .co-proc-tab.btn--primary:hover {
          background: linear-gradient(180deg, #27a9e1 0%, #1b8ec0 100%);
          color: #ffffff;
          border-color: #1b8ec0;
        }
        .co-proc-tab.btn--outline {
          background: #ffffff;
          color: #0b1f3a;
          border: 1.5px solid #e2e8f0;
        }
        .co-proc-tab.btn--outline:hover {
          background: #f0f9ff;
          color: #0b1f3a;
          border-color: #27a9e1;
        }
        .co-proc-card {
          background: #ffffff;
          border-radius: 20px;
          padding: clamp(1.25rem, 3vw, 2rem);
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 12px 32px rgba(15, 23, 42, 0.05);
          max-width: 960px;
          margin: 0 auto;
        }
        .co-proc-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
          align-items: center;
          margin-bottom: 1.25rem;
        }
        @media (min-width: 768px) {
          .co-proc-grid {
            grid-template-columns: 1.15fr 0.85fr;
            gap: 2rem;
          }
        }
        .co-proc-media {
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(15, 23, 42, 0.08);
          aspect-ratio: 16 / 10;
        }
        .co-proc-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 767px) {
          .co-proc-media {
            order: -1;
          }
          :global(.bv-hero) {
            padding-bottom: 2.25rem !important;
          }
        }
      `}</style>
    </div>
  );
}
