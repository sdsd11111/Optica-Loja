"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function AboutCollage() {
  const [openFeature, setOpenFeature] = useState<number | null>(null);

  const toggleFeature = (index: number) => {
    setOpenFeature(openFeature === index ? null : index);
  };

  return (
    <section id="nosotros" className="section section--paper about-section about-section--compact" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-grid about-grid--compact">
          {/* Columna Izquierda: Información y Credibilidad */}
          <Reveal direction="left" className="about-content">
            <div className="about-header-compact">
              <span className="eyebrow-accent">
                <span className="dot-pulse" /> CLÍNICA VISUAL FAMILIAR · LOJA
              </span>
              <h2 id="about-title" className="about-heading about-heading--compact">
                Más de 25 años cuidando la visión en Loja
              </h2>
              <p className="lead about-lead about-lead--compact">
                Somos lojanos. En la 10 de Agosto, somos una <strong>clínica visual familiar</strong> fundada por la Dra. Rosemary Guamán: integramos optometría computarizada, atención oftalmológica clínica y quirúrgica, y tecnología alemana <strong>ZEISS Vision Expert</strong> para proteger la salud ocular de cada paciente.
              </p>
            </div>

            {/* Puntos clave desplegables en Grid Compacto 2x2 (Textos exactos del Dr. en el audio) */}
            <div className="about-features-compact-grid">
              {/* Feature 01: Examen Visual Completo */}
              <div className={`about-feature-compact ${openFeature === 1 ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="about-feature-compact-btn"
                  onClick={() => toggleFeature(1)}
                  aria-expanded={openFeature === 1}
                >
                  <span className="feature-marker-compact">01</span>
                  <div className="feature-text-compact">
                    <strong className="feature-title-compact">Examen Visual Completo</strong>
                    <span className="feature-sub-compact">Agudeza visual y refracción clínica</span>
                  </div>
                  <span className="feature-arrow-compact">{openFeature === 1 ? "−" : "+"}</span>
                </button>
                {openFeature === 1 && (
                  <div className="about-feature-compact-body">
                    <p>
                      Valoración optométrica exhaustiva con equipos computarizados para una graduación milimétrica y diagnóstico primario.
                    </p>
                  </div>
                )}
              </div>

              {/* Feature 02: Consulta Oftalmológica */}
              <div className={`about-feature-compact ${openFeature === 2 ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="about-feature-compact-btn"
                  onClick={() => toggleFeature(2)}
                  aria-expanded={openFeature === 2}
                >
                  <span className="feature-marker-compact">02</span>
                  <div className="feature-text-compact">
                    <strong className="feature-title-compact">Consulta Oftalmológica</strong>
                    <span className="feature-sub-compact">Línea clínica y cirugía ocular</span>
                  </div>
                  <span className="feature-arrow-compact">{openFeature === 2 ? "−" : "+"}</span>
                </button>
                {openFeature === 2 && (
                  <div className="about-feature-compact-body">
                    <p>
                      Despistaje y control de cataratas, glaucoma, pterigión y retina con médicos especialistas y quirófano propio.
                    </p>
                  </div>
                )}
              </div>

              {/* Feature 03: Terapia Visual */}
              <div className={`about-feature-compact ${openFeature === 3 ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="about-feature-compact-btn"
                  onClick={() => toggleFeature(3)}
                  aria-expanded={openFeature === 3}
                >
                  <span className="feature-marker-compact">03</span>
                  <div className="feature-text-compact">
                    <strong className="feature-title-compact">Terapia Visual</strong>
                    <span className="feature-sub-compact">Estrabismo y ambliopía (ojo vago)</span>
                  </div>
                  <span className="feature-arrow-compact">{openFeature === 3 ? "−" : "+"}</span>
                </button>
                {openFeature === 3 && (
                  <div className="about-feature-compact-body">
                    <p>
                      Programas de rehabilitación activa para ojos desviados y ojo vago en niños y adultos. Tratamiento único en Loja.
                    </p>
                  </div>
                )}
              </div>

              {/* Feature 04: Laboratorio y Prótesis */}
              <div className={`about-feature-compact ${openFeature === 4 ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="about-feature-compact-btn"
                  onClick={() => toggleFeature(4)}
                  aria-expanded={openFeature === 4}
                >
                  <span className="feature-marker-compact">04</span>
                  <div className="feature-text-compact">
                    <strong className="feature-title-compact">Laboratorio &amp; Prótesis</strong>
                    <span className="feature-sub-compact">Lunas ZEISS y prótesis oculares</span>
                  </div>
                  <span className="feature-arrow-compact">{openFeature === 4 ? "−" : "+"}</span>
                </button>
                {openFeature === 4 && (
                  <div className="about-feature-compact-body">
                    <p>
                      Montaje de lunas alemanas ZEISS, lentes para control de miopía, lentes de contacto y prótesis oculares a medida.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Fila compacta de Métricas y CTA */}
            <div className="about-bottom-compact">
              <div className="about-metrics-pill" aria-label="Indicadores de confianza">
                <div className="about-metric-mini">
                  <strong>25+</strong> <span>Años</span>
                </div>
                <span className="metric-divider">•</span>
                <div className="about-metric-mini">
                  <strong>4.9★</strong> <span>Google</span>
                </div>
                <span className="metric-divider">•</span>
                <div className="about-metric-mini">
                  <strong>190+</strong> <span>Reseñas</span>
                </div>
              </div>

              <div className="about-cta-compact">
                <a
                  className="btn btn--primary btn--compact"
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola Óptica Loja, deseo agendar una consulta.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Agendar consulta
                </a>
                <Link href="/centro-oftalmologico-loja" className="btn btn--ghost btn--compact">
                  Ver centro diagnóstico
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Columna Derecha: Composición Compacta de 4 Imágenes */}
          <Reveal direction="right" delay={150} className="about-visual about-visual--compact">
            <div className="collage-quad-compact lightbox-trigger">
              {/* Foto 1: Fachada / Equipo */}
              <div className="quad-card quad-card--1" data-lightbox>
                <img
                  src="/home/somos-equipo.webp"
                  alt="Equipo médico y atención en Óptica Loja"
                  className="quad-img zoomable-img"
                  loading="lazy"
                  data-lightbox
                />
              </div>

              {/* Foto 2: Boutique y armazones */}
              <div className="quad-card quad-card--2" data-lightbox>
                <img
                  src="/home/somos-taller-biselado.webp"
                  alt="Taller y biselado computarizado en Óptica Loja"
                  className="quad-img zoomable-img"
                  loading="lazy"
                  data-lightbox
                />
              </div>

              {/* Foto 3: Examen oftalmológico */}
              <div className="quad-card quad-card--3" data-lightbox>
                <img
                  src="/home/somos-certificacion-zeiss.webp"
                  alt="Certificación ZEISS Vision Expert en Óptica Loja"
                  className="quad-img zoomable-img"
                  loading="lazy"
                  data-lightbox
                />
              </div>

              {/* Foto 4: Atención personalizada */}
              <div className="quad-card quad-card--4" data-lightbox>
                <img
                  src="/home/somos-atencion-paciente.webp"
                  alt="Atención médica personalizada"
                  className="quad-img zoomable-img"
                  loading="lazy"
                  data-lightbox
                />
              </div>

              {/* Badge Central ZEISS & Confianza */}
              <div className="quad-badge-center" role="note" aria-label="Distribuidor ZEISS autorizado y calificación">
                <span className="quad-badge-center__star">★ 4.9</span>
                <span className="quad-badge-center__sep">|</span>
                <span className="quad-badge-center__text">ZEISS Vision</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
