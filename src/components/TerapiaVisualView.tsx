"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { HeroSchedulePill } from "@/components/HeroSchedulePill";
import { AccordionStepsShowcase } from "./AccordionStepsShowcase";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export function TerapiaVisualView() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const stepsData = [
    {
      title: "1. Examen Sensoriomotor Inicial",
      text: "Evaluamos agudeza visual, motilidad ocular, grado de desviación (prismas) y capacidad de fusión y estereopsis de ambos ojos.",
      image: "/terapia-visual/proceso-examen-sensoriomotor.webp"
    },
    {
      title: "2. Diseño del Plan Terapéutico",
      text: "Establecemos metas concretas de agudeza visual y alineación con un cronograma semanal estimado de sesiones personalizadas.",
      image: "/terapia-visual/proceso-plan-terapeutico.webp"
    },
    {
      title: "3. Sesiones Guiadas en Consultorio",
      text: "Ejercicios clínicos con instrumental especializado, prismas, filtros polarizados y software de entrenamiento neuromuscular.",
      image: "/terapia-visual/proceso-sesion-consultorio.webp"
    },
    {
      title: "4. Pautas de Refuerzo en Casa",
      text: "Actividades diarias breves para reforzar la plasticidad cerebral y acelerar la consolidación de la visión binocular.",
      image: "/terapia-visual/proceso-pautas-casa.webp"
    },
    {
      title: "5. Evaluaciones Periódicas de Evolución",
      text: "Monitoreo continuo de avances para ajustar la dificultad de los ejercicios hasta alcanzar el alta clínica con visión binocular sólida.",
      image: "/terapia-visual/proceso-evaluacion-evolucion.webp"
    }
  ];

  const clinicalCases = [
    {
      title: "Estrabismo (Ojos desviados)",
      desc: "Reeducación neuromuscular para mejorar el control motor ocular, la alineación y la percepción de profundidad sin necesidad de cirugía en casos indicados.",
      badge: "Alineación Binocular",
      image: "/terapia-visual/caso-estrabismo.webp",
      highlight: false
    },
    {
      title: "Ambliopía (Ojo Vago)",
      desc: "Estimulación visual activa de la corteza cerebral para reactivar el ojo que no aprendió a ver al 100%, logrando recuperar agudeza visual nítida.",
      badge: "Recuperación Visual",
      image: "/terapia-visual/caso-ambliopia.webp",
      highlight: true
    },
    {
      title: "Dificultad de Lectura & Aprendizaje",
      desc: "Para niños que pierden el renglón al leer, confunden palabras, sufren dolores de cabeza al estudiar o presentan bajo rendimiento escolar inexplicable.",
      badge: "Enfoque Pediátrico",
      image: "/terapia-visual/caso-lectura-aprendizaje.webp",
      highlight: false
    },
    {
      title: "Fatiga Visual Digital & Visión Doble",
      desc: "Para adultos y universitarios con agotamiento visual severo frente a pantallas, problemas de convergencia o visión doble tras largas jornadas laborales.",
      badge: "Confort Funcional",
      image: "/terapia-visual/caso-fatiga-visual.webp",
      highlight: false
    }
  ];

  const faqs = [
    {
      q: "¿Qué es la terapia visual y para qué sirve?",
      a: "Entrenamiento neuromuscular individualizado que enseña al cerebro a controlar ambos ojos de forma coordinada, tratando estrabismos y ojo vago."
    },
    {
      q: "¿Hasta qué edad se puede tratar el ojo vago (ambliopía)?",
      a: "Aunque es más rápida en niños de 4 a 12 años, gracias a la neuroplasticidad cerebral también tratamos con éxito a adolescentes y adultos."
    },
    {
      q: "¿La terapia visual reemplaza a los lentes?",
      a: "No, se complementan: los lentes corrigen la graduación y la terapia entrena la visión binocular y el enfoque cerebral."
    },
    {
      q: "¿Cuánto dura el tratamiento?",
      a: "Un programa promedio contempla entre 12 y 24 sesiones de 45 minutos semanales en consultorio y ejercicios breves en casa."
    }
  ];

  const visibleFaqs = showAllFaqs ? faqs : faqs.slice(0, 1);

  return (
    <div className="tv-page">
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: "Terapia Visual", path: "/terapia-visual-estrabismo-loja" }])} />
      <JsonLd data={faqSchema(faqs)} />

      {/* ─── 1. HERO PEDIÁTRICO AL 70% DEL VIEWPORT ─── */}
      <section className="tv-hero hero-service">
        <div className="wrap">
          <div className="tv-hero__grid">
            <div className="tv-hero__content hero-enter-stagger">
              <div className="tv-hero__badges">
                <span className="badge-pediatric">
                  <span className="dot-pulse" /> Único Centro Especializado en Loja
                </span>
                <span className="badge-badge">Estrabismo & Ojo Vago</span>
              </div>

              <h1 className="tv-hero__title">
                Terapia Visual <span className="text-cyan">para Estrabismo y Ambliopía</span>
              </h1>

              <p className="tv-hero__lead">
                Entrenamiento neuromuscular para coordinar ambos ojos, corregir estrabismo y recuperar el ojo vago en Loja.
              </p>

              <div className="tv-hero__actions">
                <button
                  type="button"
                  className="btn btn--primary tv-hero__btn"
                  onClick={() => window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"))}
                >
                  <span>Agendar Cita</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <a href="#proceso" className="btn btn--outline">
                  <span>Ver Proceso ↓</span>
                </a>
              </div>
              <HeroSchedulePill />
            </div>

            <div className="tv-hero__media hero-media">
              <div className="tv-hero__card-image">
                <img
                  src={heroSrc("/terapia-visual/hero-terapia-visual")}
                  srcSet={heroSrcSet("/terapia-visual/hero-terapia-visual")}
                  sizes={SERVICE_HERO_SIZES}
                  alt="Sesión de terapia visual en Óptica Loja"
                  className="tv-hero__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="tv-hero__floating-card">
                  <div className="tv-floating-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="4" />
                    </svg>
                  </div>
                  <div>
                    <strong>Rehabilitación Neuro-Visual</strong>
                    <p>Entrenamiento Binocular Personalizado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. CASOS CLÍNICOS & SÍNTOMAS CON IMÁGENES (SLIDE SWIPE EN MÓVIL) ─── */}
      <section className="tv-cases-section" data-reveal="up">
        <div className="wrap">
          <div className="tv-cases-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> CONDICIONES QUE TRATAMOS
            </span>
            <h2 className="section__title">¿Para quién está indicada la Terapia Visual?</h2>
            <p className="section__desc">
              Solucionamos disfunciones visuales funcionales que los lentes convencionales no pueden resolver por sí solos:
            </p>
          </div>

          <div className="tv-cases-grid">
            {clinicalCases.map((item, idx) => (
              <div key={idx} className={`tv-case-card ${item.highlight ? "tv-case-card--highlight" : ""}`}>
                <div className="tv-case-card__image-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="tv-case-card__img"
                    loading="lazy"
                  />
                  <span className={`tv-case-badge ${item.highlight ? "tv-case-badge--cyan" : ""}`}>
                    {item.badge}
                  </span>
                </div>
                <div className="tv-case-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <a
                    href={waLink(`Hola Óptica Loja, deseo agendar una evaluación de Terapia Visual para: ${item.title}.`)}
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. ACORDEÓN DE PANELES EXPANDIBLES (5 PASOS) ─── */}
      <div id="proceso">
        <AccordionStepsShowcase
          title="Cómo desarrollamos el programa de terapia visual"
          subtitle="Pasa el cursor o toca cada etapa para descubrir cómo cuidamos cada detalle de tu atención."
          eyebrow="PROCESO GUIADO PASO A PASO"
          steps={stepsData}
          serviceName="Terapia Visual"
        />
      </div>

      {/* ─── 4. FAQ ACORDEÓN (SOLO 1 PREGUNTA VISIBLE + TOGGLE) ─── */}
      <section className="tv-faq" data-reveal="up">
        <div className="wrap wrap--narrow">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> PREGUNTAS FRECUENTES
            </span>
            <h2 className="section__title">Dudas sobre la Terapia Visual</h2>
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
                  : `Ver más dudas sobre Terapia Visual (${faqs.length - 1} más) ↓`}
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
      <section className="tv-hub-section" data-reveal="up">
        <div className="wrap">
          <div className="tv-hub-grid">
            {/* Columna Izquierda: Ecosistema Conectado */}
            <div className="tv-hub-col tv-hub-col--eco">
              <div className="ev-section-header">
                <span className="eyebrow-accent">
                  <span className="dot-pulse" /> ECOSISTEMA CONECTADO
                </span>
                <h2 className="section__title">La Terapia Visual conectada al circuito clínico</h2>
                <p className="section__lead">
                  Tratamos la visión como un sistema completo: conectamos la rehabilitación muscular con tecnología de descarte, médicos oftalmólogos y prismas de precisión.
                </p>
                <div className="ecosystem-swipe-notice">
                  <span className="swipe-notice__icon">👉</span>
                  <span>Desliza para ver los servicios conectados</span>
                  <span className="swipe-notice__arrow">→</span>
                </div>
              </div>

              <div className="tv-ecosystem__grid">
                <Link href="/diagnostico-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/diagnostico-oftalmologico/equipo-pentacam-hr.webp"
                      alt="Diagnóstico Tecnológico Pentacam y OCT"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Alta Tecnología</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Para descartar daño orgánico</span>
                    <h3 className="ev-eco-card__title">Diagnóstico Tecnológico</h3>
                    <p className="ev-eco-card__text">OCT y Pentacam HR para confirmar que retina y nervio están sanos.</p>
                    <span className="ev-eco-card__action">Ver diagnóstico →</span>
                  </div>
                </Link>

                <Link href="/centro-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/centro-oftalmologico/consulta-oftalmologica.webp"
                      alt="Médicos oftalmólogos y quirófano en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Quirófano Propio</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Si el estrabismo es quirúrgico</span>
                    <h3 className="ev-eco-card__title">Consulta Oftalmológica</h3>
                    <p className="ev-eco-card__text">Valoración con Dra. Rosemary o Dr. Víctor y acceso a quirófano.</p>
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
                    <span className="ev-eco-card__label">Refracción monocular previa</span>
                    <h3 className="ev-eco-card__title">Examen Computarizado</h3>
                    <p className="ev-eco-card__text">Medición de agudeza visual basal y refracción subjetiva de $15.</p>
                    <span className="ev-eco-card__action">Ver examen →</span>
                  </div>
                </Link>

                <Link href="/lentes-zeiss-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/lunas-zeiss/hero-lunas-zeiss.webp"
                      alt="Lunas ZEISS y prismas terapéuticos"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Lunas Alemanas</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Prismas y corrección óptica</span>
                    <h3 className="ev-eco-card__title">Lunas ZEISS & Taller</h3>
                    <p className="ev-eco-card__text">Calibración de prismas terapéuticos y tallado en laboratorio propio.</p>
                    <span className="ev-eco-card__action">Ver lunas ZEISS →</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta de Agendamiento Directo */}
            <div className="tv-hub-col tv-hub-col--cta">
              <div className="ev-cta__card">
                <span className="eyebrow-accent">
                  <span className="dot-pulse" /> SALUD VISUAL FAMILIAR
                </span>
                <h2 className="ev-cta__title">Ayuda a tus hijos a desarrollar todo su potencial visual</h2>
                <p className="ev-cta__desc">
                  Reserva una evaluación sensoriomotora en Óptica Loja. Calle 10 de Agosto (entre Olmedo y Juan José Peña).
                </p>
                <div className="ev-cta__buttons">
                  <a
                    className="btn btn--primary btn--lg btn--full"
                    href={waLink("Hola Óptica Loja, deseo agendar una Consulta de Terapia Visual para estrabismo/ojo vago.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Agendar Evaluación por WhatsApp</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <Link href="/examen-visual-loja" className="btn btn--outline btn--full">
                    Explorar Examen Visual Computarizado
                  </Link>
                </div>
                <div className="ev-cta__trust-note">
                  <span>✓ Único centro con terapia en Loja</span>
                  <span>✓ Tratamiento infantil y adulto</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}