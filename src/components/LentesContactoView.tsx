"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { HeroSchedulePill } from "@/components/HeroSchedulePill";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export function LentesContactoView() {
  const [selectedCategory, setSelectedCategory] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const contactTypes = [
    {
      name: "Blandos Esféricos",
      badge: "Más Populares",
      desc: "Ideales para miopía e hipermetropía. Elaborados en hidrogel de silicona de máxima permeabilidad de oxígeno que mantiene los ojos frescos todo el día.",
      modalities: ["Uso Diario descartable (máxima higiene)", "Uso Mensual (económico y rendidor)"],
      benefit: "Confort instantáneo desde el primer minuto",
      tag: "Diarios & Mensuales",
      image: "/lentes-de-contacto/tipo-blandos-esfericos.webp"
    },
    {
      name: "Tóricos (Astigmatismo)",
      badge: "Alta Estabilidad",
      desc: "Diseño con prisma de balasto que impide que el lente rote en el ojo al parpadear, asegurando una visión nítida y constante en todo momento.",
      modalities: ["Graduaciones cilíndricas exactas", "Enfoque deportivo dinámico"],
      benefit: "Visión nítida sin oscilaciones al parpadear",
      tag: "Astigmatismo",
      image: "/lentes-de-contacto/tipo-toricos-astigmatismo.webp"
    },
    {
      name: "Multifocales (Presbicia)",
      badge: "Más de 40 años",
      desc: "Diseñados para quienes ya necesitan lentes para leer de cerca pero no quieren usar anteojos bifocales. Transición suave entre lejos, computadora y lectura.",
      modalities: ["Visión de cerca, intermedia y lejos", "Sin armazón para trabajar"],
      benefit: "Libertad total de lectura sin anteojos",
      tag: "Presbicia",
      image: "/lentes-de-contacto/tipo-multifocales-presbicia.webp"
    },
    {
      name: "Especiales & Queratocono",
      badge: "Clínica Corneal",
      desc: "Lentes permeables al gas (RGP) y esclerales adaptados tras topografía corneal en pacientes con ectasias, queratocono o córneas irregulares complejas.",
      modalities: ["Topografía con Pentacam HR previa", "Superficie óptica rígida de alta resolución"],
      benefit: "Máxima agudeza visual en córneas complejas",
      tag: "Rígidos & Esclerales",
      image: "/lentes-de-contacto/tipo-especiales-queratocono.webp"
    },
    {
      name: "Cosméticos & Color",
      badge: "Estéticos Certificados",
      desc: "Lentes de color naturales, con o sin graduación óptica. Marcas certificadas con pigmento encapsulado para no dañar ni irritar la córnea.",
      modalities: ["Con o sin fórmula óptica", "Variedad de tonalidades naturales"],
      benefit: "Cambio de mirada con bioseguridad médica",
      tag: "Color Seguro",
      image: "/lentes-de-contacto/tipo-cosmeticos-color.webp"
    }
  ];

  const currentType = contactTypes[selectedCategory];

  const hygieneTips = [
    {
      step: "01",
      title: "Higiene rigurosa de manos",
      text: "Lávate siempre las manos con jabón neutro y sécalas con toallas sin pelusas antes de tocar tus lentes o tus ojos."
    },
    {
      step: "02",
      title: "Solución fresca en cada uso",
      text: "Nunca uses agua de grifo ni reutilices solución del día anterior. Usa líquidos multipropósito certificados."
    },
    {
      step: "03",
      title: "Respeto de tiempos de uso",
      text: "No duermas con lentes de contacto puestos a menos que sean de uso extendido expresamente autorizados por el especialista."
    },
    {
      step: "04",
      title: "Reemplazo puntual del estuche",
      text: "Cambia tu estuche cada 2 a 3 meses y mantenlo seco boca abajo cuando no contenga tus lentes."
    }
  ];

  const faqs = [
    {
      q: "¿Es difícil colocarse los lentes de contacto?",
      a: "No. En Óptica Loja recibes una sesión personalizada de entrenamiento guiado hasta que domines la técnica con total seguridad."
    },
    {
      q: "¿Puedo usar lentes de contacto si tengo astigmatismo alto?",
      a: "Sí. Disponemos de lentes tóricos de última generación con estabilización de eje para nitidez perfecta sin rotación al parpadear."
    },
    {
      q: "¿Qué incluye la prueba de adaptación?",
      a: "Medición corneal, evaluación lagrimal en lámpara de hendidura, prueba con lente diagnóstico y capacitación en higiene."
    },
    {
      q: "¿Qué precio tienen los lentes de contacto?",
      a: "Opciones mensuales accesibles, cosméticas y esclerales para queratocono. Consúltanos por WhatsApp con tu receta para cotizar."
    }
  ];

  const visibleFaqs = showAllFaqs ? faqs : faqs.slice(0, 1);

  return (
    <div className="lc-page">
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: "Lentes de Contacto", path: "/lentes-de-contacto-loja" }])} />
      <JsonLd data={faqSchema(faqs)} />

      {/* ─── 1. HERO AL 70% DEL VIEWPORT: Libertad Visual & Adaptación Corneal ─── */}
      <section className="lc-hero hero-service">
        <div className="wrap">
          <div className="lc-hero__grid">
            <div className="lc-hero__content hero-enter-stagger">
              <div className="lc-hero__badges">
                <span className="badge-contact">
                  <span className="dot-pulse" /> Adaptación Profesional & Bioseguridad
                </span>
                <span className="badge-badge">Blandos, Tóricos & Queratocono</span>
              </div>

              <h1 className="lc-hero__title">
                Adaptación Profesional de <span className="text-cyan">Lentes de Contacto</span>
              </h1>

              <p className="lc-hero__lead">
                Curvatura corneal milimétrica, oxigenación lagrimal y entrenamiento guiado con paciencia en calle 10 de Agosto.
              </p>

              <div className="lc-hero__actions">
                <button
                  type="button"
                  className="btn btn--primary lc-hero__btn"
                  onClick={() => window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"))}
                >
                  <span>Agendar Cita</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <a href="#catalogo" className="btn btn--outline">
                  <span>Ver Catálogo ↓</span>
                </a>
              </div>
              <HeroSchedulePill />
            </div>

            <div className="lc-hero__media hero-media">
              <div className="lc-hero__card-image">
                <img
                  src={heroSrc("/lentes-de-contacto/hero-lentes-contacto")}
                  srcSet={heroSrcSet("/lentes-de-contacto/hero-lentes-contacto")}
                  sizes={SERVICE_HERO_SIZES}
                  alt="Adaptación de lentes de contacto en Óptica Loja"
                  className="lc-hero__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="lc-hero__floating-card">
                  <div className="lc-floating-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                      <path d="M2 12h20" />
                    </svg>
                  </div>
                  <div>
                    <strong>Libertad Visual Total</strong>
                    <p>Campo visual amplio para deportes y trabajo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. COMPONENTE EXCLUSIVO: VISOR SELECTOR DE MATERIALES Y LENTES ─── */}
      <section className="lc-selector-section" data-reveal="up" id="catalogo">
        <div className="wrap">
          <div className="lc-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> CATÁLOGO DE CONTACTOLOGÍA
            </span>
            <h2 className="section__title">¿Qué tipo de lente de contacto necesitas?</h2>
            <p className="section__desc">
              Selecciona tu necesidad visual para ver las características, beneficios y modalidad de uso recomendada:
            </p>
          </div>

          <div className="lc-showcase-box">
            {/* Pestañas horizontales estilo pastilla */}
            <div className="lc-pill-tabs" role="tablist">
              {contactTypes.map((t, idx) => (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === idx}
                  className={`lc-pill-tab ${selectedCategory === idx ? "is-active" : ""}`}
                  onClick={() => setSelectedCategory(idx)}
                >
                  <span className="lc-pill-tag">{t.tag}</span>
                  <strong>{t.name}</strong>
                </button>
              ))}
            </div>

            {/* Tarjeta de Especificación Dinámica */}
            <div className="lc-detail-card" data-reveal="fade">
              <div className="lc-detail-grid">
                <div className="lc-detail-info">
                  <span className="badge-contact">{currentType.badge}</span>
                  <h3 className="lc-detail-title">{currentType.name}</h3>
                  <p className="lc-detail-desc">{currentType.desc}</p>

                  <div className="lc-features-box">
                    <strong>Modalidades y Aplicaciones:</strong>
                    <ul>
                      {currentType.modalities.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="lc-benefit-alert">
                    <span className="lc-benefit-check">✓</span>
                    <span><strong>Beneficio Clave:</strong> {currentType.benefit}</span>
                  </div>

                  <div className="lc-detail-actions">
                    <a
                      href={waLink(`Hola Óptica Loja, deseo consultar sobre lentes de contacto: ${currentType.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <span>Consultar disponibilidad y precios</span>
                    </a>
                  </div>
                </div>

                <div className="lc-detail-media">
                  <div className="lc-media-card">
                    <img
                      src={currentType.image}
                      alt={currentType.name}
                      className="lc-media-img"
                    />
                    <div className="lc-media-overlay">
                      <span>✓ Adaptación y prueba en lámpara de hendidura</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. PROTOCOLO DE HIGIENE & BIOSEGURIDAD (4 Pasos) ─── */}
      <section className="lc-hygiene-section" data-reveal="up">
        <div className="wrap">
          <div className="lc-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> SALUD CORNEAL
            </span>
            <h2 className="section__title">Protocolo de Cuidado e Higiene Segura</h2>
            <p className="section__desc">
              Tus ojos son delicados. Sigue estas 4 reglas de oro para disfrutar de tus lentes de contacto sin riesgo de infecciones:
            </p>
          </div>

          <div className="lc-hygiene-grid">
            {hygieneTips.map((tip) => (
              <div key={tip.step} className="lc-hygiene-card" style={{ display: "flex", flexDirection: "column" }}>
                <div className="lc-step-num">{tip.step}</div>
                <h3>{tip.title}</h3>
                <p style={{ flex: 1 }}>{tip.text}</p>
                <a
                  href={waLink(`Hola Óptica Loja, tengo una consulta sobre lentes de contacto (${tip.title}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opti-btn opti-btn--verde"
                  style={{ marginTop: "1rem", width: "100%", justifyContent: "center" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.969 0-3.81-.524-5.4-1.433l-.387-.229-4.012.987.987-3.996-.248-.402A9.942 9.942 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  <span>Agendar por WhatsApp</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FAQ ACORDEÓN (SOLO 1 PREGUNTA VISIBLE INICIAL + TOGGLE) ─── */}
      <section className="lc-faq" data-reveal="up">
        <div className="wrap wrap--narrow">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> PREGUNTAS FRECUENTES
            </span>
            <h2 className="section__title">Resolvemos tus dudas sobre Lentes de Contacto</h2>
          </div>

          <div className="ev-faq__accordion">
            {visibleFaqs.map((f, idx) => {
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

          <div className="center" style={{ marginTop: "1.75rem" }}>
            <button
              type="button"
              className="ev-faq__btn-toggle"
              onClick={() => setShowAllFaqs(!showAllFaqs)}
              aria-expanded={showAllFaqs}
            >
              <span>
                {showAllFaqs
                  ? "Mostrar menos preguntas ↑"
                  : `Ver más dudas sobre Lentes de Contacto (${faqs.length - 1} más) ↓`}
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: showAllFaqs ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease"
                }}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ─── 5. HUB INTEGRADO A LA PAR: CIRCUITO CLÍNICO + CTA FINAL ─── */}
      <section className="ev-hub-section" data-reveal="up">
        <div className="wrap">
          <div className="ev-hub-grid">
            {/* Columna Izquierda: Ecosistema Conectado */}
            <div className="ev-hub-col ev-hub-col--eco">
              <div className="ev-section-header">
                <span className="eyebrow-accent">
                  <span className="dot-pulse" /> ECOSISTEMA CONECTADO
                </span>
                <h2 className="section__title">Los Lentes de Contacto conectados a tu salud ocular</h2>
                <p className="section__lead">
                  No vendemos cajas de lentes a ciegas. Vinculamos tu adaptación con topografía corneal, médicos especialistas y gafas de descanso para cuidar tu córnea a largo plazo.
                </p>
                <div className="ecosystem-swipe-notice">
                  <span className="swipe-notice__icon">👉</span>
                  <span>Desliza para ver los servicios conectados</span>
                  <span className="swipe-notice__arrow">→</span>
                </div>
              </div>

              <div className="ev-ecosystem__grid">
                <Link href="/diagnostico-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/diagnostico-oftalmologico/equipo-pentacam-hr.webp"
                      alt="Topografía corneal Pentacam HR 3D en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Alta Tecnología</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Topografía y Queratocono</span>
                    <h3 className="ev-eco-card__title">Diagnóstico Tecnológico</h3>
                    <p className="ev-eco-card__text">Pentacam HR 3D para mapeo corneal milimétrico y lentes esclerales.</p>
                    <span className="ev-eco-card__action">Ver diagnóstico →</span>
                  </div>
                </Link>

                <Link href="/centro-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/centro-oftalmologico/consulta-oftalmologica.webp"
                      alt="Consulta médica oftalmológica en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Médicos Propios</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Ojo seco & alergias oculares</span>
                    <h3 className="ev-eco-card__title">Consulta Oftalmológica</h3>
                    <p className="ev-eco-card__text">Evaluación de superficie corneal con la Dra. Rosemary y Dr. Víctor.</p>
                    <span className="ev-eco-card__action">Ver especialistas →</span>
                  </div>
                </Link>

                <Link href="/examen-visual-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/examen-visual/hero-examen-visual.webp"
                      alt="Examen visual computarizado en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Refracción $15</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Graduación previa de $15</span>
                    <h3 className="ev-eco-card__title">Examen Computarizado</h3>
                    <p className="ev-eco-card__text">Refracción subjetiva y cartilla de optotipos para calcular dioptrías exactas.</p>
                    <span className="ev-eco-card__action">Ver examen visual →</span>
                  </div>
                </Link>

                <Link href="/lentes-zeiss-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/lunas-zeiss/hero-lunas-zeiss.webp"
                      alt="Lunas ZEISS y gafas de descanso"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Gafas de Descanso</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Alternancia saludable</span>
                    <h3 className="ev-eco-card__title">Lunas ZEISS & Taller</h3>
                    <p className="ev-eco-card__text">Armazones de descanso con filtro BluePro para oxigenar los ojos en casa.</p>
                    <span className="ev-eco-card__action">Ver lunas ZEISS →</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta de Agendamiento Directo */}
            <div className="ev-hub-col ev-hub-col--cta">
              <div className="ev-cta__card">
                <span className="eyebrow-accent">
                  <span className="dot-pulse" /> MATRIZ 10 DE AGOSTO
                </span>
                <h2 className="ev-cta__title">Empieza a disfrutar de la libertad de ver bien</h2>
                <p className="ev-cta__desc">
                  Reserva tu prueba de adaptación de lentes de contacto en Óptica Loja. Te enseñamos colocación y bioseguridad con paciencia.
                </p>
                <div className="ev-cta__buttons">
                  <a
                    className="btn btn--primary btn--lg btn--full"
                    href={waLink("Hola Óptica Loja, deseo agendar mi Prueba de Adaptación de Lentes de Contacto en la Matriz 10 de Agosto.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Agendar mi prueba por WhatsApp</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <Link href="/examen-visual-loja" className="btn btn--outline btn--full">
                    ¿Necesitas examen visual previo?
                  </Link>
                </div>
                <div className="ev-cta__trust-note">
                  <span>✓ Prueba diagnóstica en consultorio</span>
                  <span>✓ Entrenamiento incluido</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}