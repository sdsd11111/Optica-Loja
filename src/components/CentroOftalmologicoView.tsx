"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { HeroSchedulePill } from "@/components/HeroSchedulePill";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export function CentroOftalmologicoView() {
  const [activeTab, setActiveTab] = useState<"clinica" | "quirofano" | "especialistas">("clinica");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const faqs = [
    {
      q: "¿Quiénes son los médicos oftalmólogos que atienden?",
      a: "Dra. Rosemary Guamán (25+ años, Glaucoma), Dr. Víctor Lomas (Cirujano de Retina y Vítreo) y Dra. Janette Lomas (Oftalmología Clínica)."
    },
    {
      q: "¿Qué cirugías y emergencias atienden en su quirófano propio?",
      a: "Pterigión con plastia, cataratas con LIO, sutura de cortes, extracción de cuerpos extraños y cirugías de retina."
    },
    {
      q: "¿Cuál es el costo de la consulta especializada?",
      a: "La consulta médica oftalmológica tiene un valor referencial de $50 e incluye biomicroscopía, tonometría y fondo de ojo."
    },
    {
      q: "¿Atienden emergencias oculares sin cita previa?",
      a: "Sí. Ante dolor agudo, cortes o traumatismos, atendemos de urgencia en nuestra sede matriz de calle 10 de Agosto."
    }
  ];

  return (
    <div className="co-page">
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: "Centro Oftalmológico", path: "/centro-oftalmologico-loja" }])} />
      <JsonLd data={faqSchema(faqs)} />

      {/* ─── 1. HERO AL 70% DEL VIEWPORT: Presencia Médico-Quirúrgica de Vanguardia ─── */}
      <section className="co-hero hero-service">
        <div className="wrap">
          <div className="co-hero__grid">
            <div className="co-hero__content hero-enter-stagger">
              <div className="co-hero__badges">
                <span className="badge-surgery">
                  <span className="dot-pulse" /> Quirófano Propio & Emergencias
                </span>
                <span className="badge-badge">Especialistas en Glaucoma y Retina</span>
              </div>

              <h1 className="co-hero__title">
                Centro Oftalmológico <span className="text-cyan">y Quirúrgico en Loja</span>
              </h1>

              <p className="co-hero__lead">
                Médicos especialistas en glaucoma y retina, cirugías y urgencias en quirófano propio.
              </p>

              <div className="co-hero__actions">
                <button
                  type="button"
                  className="btn btn--primary co-hero__btn"
                  onClick={() => window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"))}
                >
                  <span>Agendar Consulta</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <Link href="/diagnostico-oftalmologico-loja" className="btn btn--outline">
                  <span>Ver Diagnóstico →</span>
                </Link>
              </div>
              <HeroSchedulePill />

              <div className="co-hero__trust">
                <div className="co-trust-item">
                  <strong>25+ Años</strong>
                  <span>Trayectoria de la Dra. Rosemary Guamán</span>
                </div>
                <div className="co-trust-divider" />
                <div className="co-trust-item">
                  <strong>Retinólogo</strong>
                  <span>Cirugía de retina en Loja (Dr. Víctor Lomas)</span>
                </div>
                <div className="co-trust-divider" />
                <div className="co-trust-item">
                  <strong>Quirófano</strong>
                  <span>Atención directa sin derivación</span>
                </div>
              </div>
            </div>

            <div className="co-hero__media hero-media">
              <div className="co-hero__card-image">
                <img
                  src={heroSrc("/centro-oftalmologico/lomas-cirugia", 960)}
                  srcSet={heroSrcSet("/centro-oftalmologico/lomas-cirugia", [480, 720, 960])}
                  sizes={SERVICE_HERO_SIZES}
                  alt="Centro Quirúrgico y Diagnóstico Oftalmológico Óptica Loja"
                  className="co-hero__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="co-hero__floating-card">
                  <div className="co-floating-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2v20M2 12h20" />
                    </svg>
                  </div>
                  <div>
                    <strong>Atención Médica Integral</strong>
                    <p>Clínica, Diagnóstico y Cirugía Ocular</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. SISTEMA INTERACTIVO DE PESTAÑAS (TABS PROFESIONALES) ─── */}
      <section className="co-tabs-section" data-reveal="up">
        <div className="wrap">
          <div className="co-tabs-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> NUESTRAS ÁREAS CLÍNICAS
            </span>
            <h2 className="section__title">Atención Médica Especializada</h2>
            <p className="section__desc">
              Selecciona el área clínica para conocer nuestros especialistas, procedimientos quirúrgicos y tecnología:
            </p>
          </div>

          {/* Barra de Tabs Interactiva */}
          <div className="co-tabs-bar" role="tablist" aria-label="Especialidades Oftalmológicas">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "clinica"}
              className={`co-tab-btn ${activeTab === "clinica" ? "is-active" : ""}`}
              onClick={() => setActiveTab("clinica")}
            >
              <span className="co-tab-num">01</span>
              <div className="co-tab-text">
                <strong>Consulta Oftalmológica</strong>
                <span>Diagnóstico clínico y patologías</span>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "quirofano"}
              className={`co-tab-btn ${activeTab === "quirofano" ? "is-active" : ""}`}
              onClick={() => setActiveTab("quirofano")}
            >
              <span className="co-tab-num">02</span>
              <div className="co-tab-text">
                <strong>Quirófano & Urgencias</strong>
                <span>Cirugía ambulatoria y emergencias</span>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "especialistas"}
              className={`co-tab-btn ${activeTab === "especialistas" ? "is-active" : ""}`}
              onClick={() => setActiveTab("especialistas")}
            >
              <span className="co-tab-num">03</span>
              <div className="co-tab-text">
                <strong>Cuerpo Médico</strong>
                <span>Dra. Rosemary y Dr. Víctor Lomas</span>
              </div>
            </button>
          </div>

          {/* Panel Dinámico según Tab Seleccionado */}
          <div className="co-tab-content">
            {activeTab === "clinica" && (
              <div className="co-tab-pane" data-reveal="fade">
                <div className="co-pane-grid">
                  <div className="co-pane-info">
                    <span className="co-pane-tag">Evaluación Médica Completa</span>
                    <h3>Diagnóstico clínico oportuno</h3>
                    <p>
                      Evaluación biomicroscópica de fondo de ojo y presión intraocular para detección precoz:
                    </p>
                    <ul className="co-pane-list">
                      <li><strong>Glaucoma:</strong> Medición de tensión y control de nervio óptico.</li>
                      <li><strong>Queratocono:</strong> Descarte y seguimiento corneal.</li>
                      <li><strong>Cataratas:</strong> Diagnóstico y cálculo biométrico.</li>
                      <li><strong>Retina & Diabetes:</strong> Mapeo vascular con OCT.</li>
                    </ul>
                    <a
                      className="btn btn--primary btn--sm"
                      href={waLink("Hola Óptica Loja, deseo agendar una Consulta Médica de Oftalmología.")}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Agendar Consulta ($50 aprox.)
                    </a>
                  </div>
                  <div className="co-pane-media">
                    <img src="/centro-oftalmologico/consulta-oftalmologica.webp" alt="Consulta médica oftalmológica" className="co-pane-img" loading="lazy" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "quirofano" && (
              <div className="co-tab-pane" data-reveal="fade">
                <div className="co-pane-grid">
                  <div className="co-pane-info">
                    <span className="co-pane-tag co-pane-tag--red">Resolución Inmediata en Loja</span>
                    <h3>Quirófano Propio para Cirugías</h3>
                    <p>
                      Instalaciones quirúrgicas equipadas para intervenir sin derivaciones externas:
                    </p>
                    <ul className="co-pane-list">
                      <li><strong>Urgencias:</strong> Cortes, traumatismos y cuerpos extraños.</li>
                      <li><strong>Pterigión (Carnosidad):</strong> Cirugía con plastia conjuntival.</li>
                      <li><strong>Catarata:</strong> Extracción con implante de Lente Intraocular.</li>
                      <li><strong>Retina & Vítreo:</strong> Vitrectomía con el Dr. Víctor Lomas.</li>
                    </ul>
                    <a
                      className="btn btn--primary btn--sm"
                      href={waLink("Hola Óptica Loja, tengo una URGENCIA oftalmológica o consulta quirúrgica.")}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Consultar Urgencia Quirúrgica
                    </a>
                  </div>
                  <div className="co-pane-media">
                    <img src="/images/Lomas-cirugia 2.jpeg" alt="Quirófano y cirugía ocular" className="co-pane-img" loading="lazy" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "especialistas" && (
              <div className="co-tab-pane" data-reveal="fade">
                <div className="co-doctors-grid">
                  {/* Doctora Rosemary Guamán */}
                  <div className="co-doctor-card">
                    <div className="co-doc-header">
                      <div className="co-doc-avatar">
                        <img
                          src="/images/dr. rosemary.webp"
                          alt="Dra. Rosemary Guamán, Glaucomatóloga y Cirujana"
                          className="co-doc-avatar-img"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h3>Dra. Rosemary Guamán</h3>
                        <span className="co-doc-spec">Glaucomatóloga & Cirujana</span>
                      </div>
                    </div>
                    <p className="co-doc-bio">
                      Fundadora · 25+ años de trayectoria. Máxima referente provincial en diagnóstico y control de glaucoma.
                    </p>
                    <span className="co-doc-badge">Sede Matriz 10 de Agosto</span>
                  </div>

                  {/* Doctor Víctor Lomas */}
                  <div className="co-doctor-card co-doctor-card--featured">
                    <div className="co-doc-header">
                      <div className="co-doc-avatar co-doc-avatar--cyan">
                        <img
                          src="/images/dr. victor lomas.webp"
                          alt="Dr. Víctor Lomas, Cirujano de Retina y Vítreo"
                          className="co-doc-avatar-img"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h3>Dr. Víctor Lomas</h3>
                        <span className="co-doc-spec">Cirujano de Retina y Vítreo</span>
                      </div>
                    </div>
                    <p className="co-doc-bio">
                      Subespecialista en vitrectomía, retinopatía diabética compleja y desprendimientos de retina en Loja.
                    </p>
                    <span className="co-doc-badge co-doc-badge--cyan">Lomas Visión & Quirófano</span>
                  </div>

                  {/* Doctora Janette Lomas */}
                  <div className="co-doctor-card">
                    <div className="co-doc-header">
                      <div className="co-doc-avatar">
                        <img
                          src="/centro-oftalmologico/dra-janette-lomas.webp"
                          alt="Dra. Janette Lomas, Oftalmóloga Clínica"
                          className="co-doc-avatar-img"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h3>Dra. Janette Lomas</h3>
                        <span className="co-doc-spec">Oftalmóloga Clínica</span>
                      </div>
                    </div>
                    <p className="co-doc-bio">
                      Evaluación preventiva, despistaje oftalmológico integral y control de salud visual familiar.
                    </p>
                    <span className="co-doc-badge">Centro Oftalmológico</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── 3. TECNOLOGÍA DE APOYO QUIRÚRGICO Y CLÍNICO (PUENTE A DIAGNÓSTICO) ─── */}
      <section className="co-tech-bridge" data-reveal="up" id="diagnostico">
        <div className="wrap">
          <div className="co-tabs-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> TECNOLOGÍA PREQUIRÚRGICA
            </span>
            <h2 className="section__title">Respaldo Diagnóstico para tu Cirugía y Consulta</h2>
            <p className="section__desc">
              Nuestros oftalmólogos trabajan con equipos de alta precisión integrados en la misma sede:
            </p>
          </div>

          <div className="co-bridge-grid">
            <div className="co-bridge-card">
              <span className="co-bridge-tag">Córnea 3D</span>
              <h3>Pentacam AXL</h3>
              <p>Tomografía corneal indispensable para descartar queratocono y planificar cirugía refractiva o de catarata.</p>
              <a
                href={waLink("Hola Óptica Loja, deseo agendar un estudio de Pentacam AXL.")}
                target="_blank"
                rel="noopener noreferrer"
                className="opti-btn opti-btn--verde"
                style={{ marginTop: "auto" }}
              >
                <span>Agendar Pentacam</span>
              </a>
            </div>
            <div className="co-bridge-card">
              <span className="co-bridge-tag">Retina &amp; Glaucoma</span>
              <h3>OCT Macular y Nervio Óptico</h3>
              <p>Cortes micrométricos sin contacto para seguimiento de glaucoma, diabetes y mácula.</p>
              <a
                href={waLink("Hola Óptica Loja, deseo agendar una Tomografía OCT Macular / Nervio Óptico.")}
                target="_blank"
                rel="noopener noreferrer"
                className="opti-btn opti-btn--verde"
                style={{ marginTop: "auto" }}
              >
                <span>Agendar OCT</span>
              </a>
            </div>
            <div className="co-bridge-card">
              <span className="co-bridge-tag">Cálculo de Lente</span>
              <h3>Biometría Óptica IOL</h3>
              <p>Medición exacta del lente intraocular antes de una cirugía de catarata.</p>
              <a
                href={waLink("Hola Óptica Loja, deseo agendar una Biometría Óptica IOL.")}
                target="_blank"
                rel="noopener noreferrer"
                className="opti-btn opti-btn--verde"
                style={{ marginTop: "auto" }}
              >
                <span>Agendar Biometría</span>
              </a>
            </div>
          </div>

          <div className="co-bridge-cta">
            <Link href="/diagnostico-oftalmologico-loja" className="btn btn--outline">
              Ver todos los equipos de diagnóstico →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 4. FAQ ACORDEÓN MÉDICO (1 VISIBLE POR DEFECTO + BOTÓN EXPANDIR) ─── */}
      <section className="co-faq" data-reveal="up">
        <div className="wrap wrap--narrow">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> PREGUNTAS FRECUENTES
            </span>
            <h2 className="section__title">Dudas sobre tu Consulta Oftalmológica</h2>
          </div>

          <div className="ev-faq__accordion">
            {(showAllFaqs ? faqs : faqs.slice(0, 1)).map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className={`ev-faq__item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="ev-faq__question"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{f.q}</span>
                    <span className="ev-faq__arrow">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="ev-faq__answer">
                      <p>{f.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "1.25rem" }}>
            <button
              type="button"
              className="btn btn--outline"
              style={{ padding: "0.6rem 1.4rem", fontSize: "0.92rem", borderRadius: "999px" }}
              onClick={() => setShowAllFaqs(!showAllFaqs)}
            >
              {showAllFaqs ? "Ver menos preguntas ↑" : `Ver más preguntas frecuentes (+${faqs.length - 1}) ↓`}
            </button>
          </div>
        </div>
      </section>

      {/* ─── 5. HUB INTEGRADO A LA PAR: CIRCUITO OFTALMOLÓGICO Y SERVICIOS CONECTADOS ─── */}
      <section className="ev-hub-section" data-reveal="up">
        <div className="wrap">
          <div className="ev-hub-grid">
            {/* Columna Izquierda: Ecosistema Conectado */}
            <div className="ev-hub-col ev-hub-col--eco">
              <span className="eyebrow-accent">
                <span className="dot-pulse" /> CIRCUITO MÉDICO INTEGRADO
              </span>
              <h2 className="ev-hub__title">
                Medicina oftalmológica respaldada por todo el centro
              </h2>
              <p className="ev-hub__desc">
                Cirugía, diagnóstico 3D y óptica de precisión en la misma sede.
              </p>
              
              <div className="ecosystem-swipe-notice">
                <span>👉 Desliza para ver los servicios conectados →</span>
              </div>

              <div className="ev-ecosystem__grid">
                {/* Card 1: Diagnóstico Tecnológico */}
                <Link href="/diagnostico-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/images/Home/servicio-oftalmologico.jpg" 
                      alt="Diagnóstico Tecnológico Pentacam y OCT" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Alta Tecnología</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Apoyo diagnóstico 3D</span>
                    <h3 className="ev-eco-card__title">Diagnóstico Tecnológico</h3>
                    <p className="ev-eco-card__text">
                      Pentacam HR y tomografía OCT en el mismo centro.
                    </p>
                    <span className="ev-eco-card__action">Ver diagnóstico →</span>
                  </div>
                </Link>

                {/* Card 2: Examen Visual Computarizado */}
                <Link href="/examen-visual-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/images/Home/servicio-examen.jpg" 
                      alt="Examen visual computarizado en Óptica Loja" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Refracción $15</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Puerta de entrada</span>
                    <h3 className="ev-eco-card__title">Examen Computarizado</h3>
                    <p className="ev-eco-card__text">
                      Refracción digital y triaje visual de 20 minutos.
                    </p>
                    <span className="ev-eco-card__action">Ver examen visual →</span>
                  </div>
                </Link>

                {/* Card 3: Terapia Visual */}
                <Link href="/terapia-visual-estrabismo-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/images/Home/servicio-terapia-visual.jpg" 
                      alt="Terapia visual para estrabismo" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Pioneros en Loja</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Rehabilitación</span>
                    <h3 className="ev-eco-card__title">Terapia Visual</h3>
                    <p className="ev-eco-card__text">
                      Entrenamiento para estrabismo y ambliopía.
                    </p>
                    <span className="ev-eco-card__action">Ver terapia visual →</span>
                  </div>
                </Link>

                {/* Card 4: Lunas ZEISS */}
                <Link href="/lentes-zeiss-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/images/Home/servicio-lentes-zeiss.jpg" 
                      alt="Lunas ZEISS de alta definición" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Lunas Alemanas</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Filtros médicos</span>
                    <h3 className="ev-eco-card__title">Lunas ZEISS & Taller</h3>
                    <p className="ev-eco-card__text">
                      Protección UV 100% y descanso postquirúrgico.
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
                  Protege tu salud ocular con médicos especialistas
                </h2>
                <p className="ev-cta__desc">
                  Consulta especializada con la Dra. Rosemary Guamán (Glaucoma) o el Dr. Víctor Lomas (Retina y Vítreo). Acceso inmediato a quirófano y diagnóstico tecnológico.
                </p>

                <div className="ev-cta__buttons">
                  <a
                    className="btn btn--primary btn--lg btn--full"
                    href={waLink("Hola Óptica Loja, deseo agendar una Cita Médica con el Especialista Oftalmólogo.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Agendar con Especialista por WhatsApp</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <Link href="/diagnostico-oftalmologico-loja" className="btn btn--outline btn--full">
                    Ver Equipos Diagnósticos
                  </Link>
                </div>

                <div className="ev-cta__trust-note">
                  <span>✓ 25+ años de trayectoria quirúrgica en Loja</span>
                  <span>✓ Quirófano propio para urgencias y traumatismos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
