"use client";

import { Reveal } from "./Reveal";

export function AboutCollage() {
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
