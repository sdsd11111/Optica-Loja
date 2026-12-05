"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { HeroSchedulePill } from "@/components/HeroSchedulePill";
import { InteractiveBentoShowcase } from "./InteractiveBentoShowcase";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export function ExamenVisualView() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [compareTab, setCompareTab] = useState<"loja" | "rapidas">("loja");

  const bentoOptions = [
    {
      title: "1. Medición Digital Computarizada (Autorrefractómetro)",
      text: "Lectura digital precisa y objetiva de las curvaturas corneales y graduación base en cuestión de segundos, sin contacto ni molestias, detectando miopía, astigmatismo e hipermetropía.",
      tag: "Tecnología Óptica Digital",
      image: "/examen-visual/gabinete-autorrefractometro.webp"
    },
    {
      title: "2. Refracción Subjetiva y Afinación con Foróptero",
      text: "Ajuste fino personalizado donde probamos combinaciones exactas para que tu visión sea completamente nítida, confortable y sin generar mareos ni fatiga muscular.",
      tag: "Precisión Clínica",
      image: "/examen-visual/gabinete-foroptero.webp"
    },
    {
      title: "3. Evaluación Binocular y Descarte de Ojo Vago",
      text: "Comprobamos que ambos ojos coordinen y enfoquen en perfecta sincronía, descartando problemas de convergencia, visión doble o signos tempranos de ambliopía.",
      tag: "Salud Sensoriomotora",
      image: "/examen-visual/gabinete-vision-binocular.webp"
    },
    {
      title: "4. Inspección Preventiva de Medios Oculares",
      text: "Evaluamos córnea, cristalino y cámara anterior. Si detectamos signos de catarata, sospecha de glaucoma o queratocono, te canalizamos de inmediato con nuestros oftalmólogos.",
      tag: "Descarte Ocular",
      image: "/examen-visual/gabinete-lampara-hendidura.webp"
    },
    {
      title: "5. Entrega de Receta Médica y Asesoría de Lunas",
      text: "Te entregamos tu prescripción detallada y te asesoramos con honestidad sobre el tipo de lunas (monofocales, progresivas o tecnología alemana ZEISS) acordes a tus necesidades reales.",
      tag: "Garantía Óptica Loja",
      image: "/examen-visual/gabinete-receta-asesoria.webp"
    }
  ];

  const faqs = [
    {
      q: "¿Cuánto dura el examen visual y cuál es su costo?",
      a: "Dura entre 20 y 30 minutos de atención personalizada. Su costo es de solo $15 e incluye refracción digital computarizada sin compromiso de compra."
    },
    {
      q: "¿Cuál es la diferencia entre un examen rápido y el de Óptica Loja?",
      a: "No hacemos mediciones de 2 minutos para vender armazones: realizamos foróptero, visión binocular y descarte clínico preventivo de patologías."
    },
    {
      q: "¿Qué sucede si detectan una alteración en córnea o retina?",
      a: "Te canalizamos de inmediato con nuestros médicos oftalmólogos (Glaucoma y Retina) con tomógrafo Pentacam, OCT y quirófano propio en la misma sede."
    },
    {
      q: "¿A partir de qué edad pueden evaluarse los niños?",
      a: "Recomendamos evaluar a los niños desde los 3 a 4 años para detectar a tiempo ojo vago (ambliopía) o problemas escolares de enfoque."
    }
  ];

  return (
    <div className="ev-page">
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: "Examen Visual Computarizado", path: "/examen-visual-loja" }])} />
      <JsonLd data={faqSchema(faqs)} />

      {/* ─── 1. HERO AL 70% DEL VIEWPORT: Presencia Médica Imponente ─── */}
      <section className="ev-hero hero-service">
        <div className="wrap">
          <div className="ev-hero__grid">
            <div className="ev-hero__content hero-enter-stagger">
              <div className="ev-hero__badges">
                <span className="badge-clinic">
                  <span className="dot-pulse" /> Consulta Optométrica de Precisión
                </span>
              </div>
              
              <h1 className="ev-hero__title">
                Examen Visual Computarizado <span className="text-cyan">en Óptica Loja</span>
              </h1>
              
              <p className="ev-hero__lead">
                Salud refractiva de precisión, descanso digital y descarte preventivo de patologías en calle 10 de Agosto.
              </p>

              <div className="ev-hero__actions">
                <button
                  type="button"
                  className="btn btn--primary ev-hero__btn"
                  onClick={() => window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"))}
                >
                  <span>Agendar Cita</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
                
                <a href="#gabinete" className="btn btn--outline">
                  <span>Ver Tecnología ↓</span>
                </a>
              </div>
              <HeroSchedulePill />
            </div>

            <div className="ev-hero__media hero-media">
              <div className="ev-hero__card-image">
                <img
                  src={heroSrc("/examen-visual/hero-examen-visual")}
                  srcSet={heroSrcSet("/examen-visual/hero-examen-visual")}
                  sizes={SERVICE_HERO_SIZES}
                  alt="Optometrista realizando examen visual computarizado en Óptica Loja"
                  className="ev-hero__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="ev-hero__floating-card">
                  <div className="ev-floating-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  <div>
                    <strong>Refracción Digital de Precisión</strong>
                    <p>Autorrefractómetro + Foróptero Clínico</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. COMPONENTE ESTRELLA EXCLUSIVO: BENTO VERTICAL DE GABINETE (Captura 1) ─── */}
      <div id="gabinete">
        <InteractiveBentoShowcase
          title="Qué incluye tu examen visual completo"
          subtitle="Selecciona cada etapa para conocer cómo evaluamos tu salud refractiva y visual con tecnología digital."
          eyebrow="GABINETE DIGITAL DE OPTOMETRÍA"
          options={bentoOptions}
          defaultImage="/images/optometrista-3-trabajando.jpg"
          serviceName="Examen Visual"
        />
      </div>

      {/* ─── 3. COMPARATIVA EXCLUSIVA: ÓPTICA LOJA VS. ÓPTICAS RÁPIDAS ─── */}
      <section className="ev-compare" data-reveal="up">
        <div className="wrap">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> DIFERENCIA CLÍNICA
            </span>
            <h2 className="section__title">No todos los exámenes de la vista son iguales</h2>
            <p className="section__lead">
              En Loja abundan locales que ofrecen «examen gratis en 3 minutos». Aquí está la diferencia que cuida tu salud a largo plazo.
            </p>
          </div>

          {/* Selector de pestañas exclusivo para móvil */}
          <div className="ev-compare__mobile-tabs" role="tablist" aria-label="Comparativa de examen">
            <button
              type="button"
              role="tab"
              aria-selected={compareTab === "loja"}
              className={`ev-comp-tab-pill ev-comp-tab-pill--good ${compareTab === "loja" ? "is-active" : ""}`}
              onClick={() => setCompareTab("loja")}
            >
              <span className="dot-pulse" />
              <span>Estándar Óptica Loja</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={compareTab === "rapidas"}
              className={`ev-comp-tab-pill ev-comp-tab-pill--bad ${compareTab === "rapidas" ? "is-active" : ""}`}
              onClick={() => setCompareTab("rapidas")}
            >
              <span>Ópticas Rápidas (3 min)</span>
            </button>
          </div>

          <div className="ev-compare__cards">
            {/* Columna roja: ópticas rápidas */}
            <div className={`ev-compare__card ev-compare__card--bad ${compareTab === "rapidas" ? "is-tab-active" : "is-tab-hidden"}`}>
              <div className="ev-compare__card-header">
                <div className="ev-compare__card-icon ev-compare__card-icon--bad">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                </div>
                <div>
                  <span className="ev-compare__card-tag">Ópticas comerciales rápidas</span>
                  <h3 className="ev-compare__card-title">«Examen en 3 minutos»</h3>
                </div>
              </div>
              <ul className="ev-compare__list ev-compare__list--bad">
                <li>
                  <span className="ev-list-bullet ev-list-bullet--bad">✗</span>
                  <span>Lectura de autorefractómetro sin afinamiento clínico exhaustivo</span>
                </li>
                <li>
                  <span className="ev-list-bullet ev-list-bullet--bad">✗</span>
                  <span>Orientado a venderte el armazón más costoso, no a cuidar tu salud</span>
                </li>
                <li>
                  <span className="ev-list-bullet ev-list-bullet--bad">✗</span>
                  <span>Sin evaluación de visión binocular ni coordinación oculomotora</span>
                </li>
                <li>
                  <span className="ev-list-bullet ev-list-bullet--bad">✗</span>
                  <span>Sin equipos ni especialistas si detectan una patología grave</span>
                </li>
              </ul>
              <div className="ev-compare__card-footer">
                <a
                  href={waLink("Hola Óptica Loja, quiero agendar un examen visual clínico completo (no de 3 minutos).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opti-btn opti-btn--verde"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.969 0-3.81-.524-5.4-1.433l-.387-.229-4.012.987.987-3.996-.248-.402A9.942 9.942 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  <span>Agendar evaluación real</span>
                </a>
              </div>
            </div>

            {/* Divisor visual (solo desktop) */}
            <div className="ev-compare__vs">
              <span>VS</span>
            </div>

            {/* Columna azul: Óptica Loja */}
            <div className={`ev-compare__card ev-compare__card--good ${compareTab === "loja" ? "is-tab-active" : "is-tab-hidden"}`}>
              <div className="ev-compare__card-header">
                <div className="ev-compare__card-icon ev-compare__card-icon--good">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div>
                  <span className="ev-compare__card-tag ev-compare__card-tag--good">Estándar Óptica Loja</span>
                  <h3 className="ev-compare__card-title">Evaluación Optométrica Completa</h3>
                </div>
              </div>
              <ul className="ev-compare__list ev-compare__list--good">
                <li>
                  <span className="ev-list-bullet ev-list-bullet--good">✓</span>
                  <span><strong>20 a 30 min de consulta dedicada</strong> con foróptero digital y cartilla de optotipos</span>
                </li>
                <li>
                  <span className="ev-list-bullet ev-list-bullet--good">✓</span>
                  <span><strong>Afinación milimétrica:</strong> nitidez garantizada sin mareos ni esfuerzo visual</span>
                </li>
                <li>
                  <span className="ev-list-bullet ev-list-bullet--good">✓</span>
                  <span><strong>Evaluación binocular completa:</strong> prevención de ojo vago y fatiga muscular</span>
                </li>
                <li>
                  <span className="ev-list-bullet ev-list-bullet--good">✓</span>
                  <span><strong>Clínica oftalmológica integrada:</strong> derivación directa a Pentacam, OCT y médicos especialistas</span>
                </li>
              </ul>
              <div className="ev-compare__card-footer" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <span className="ev-compare__price">Consulta optométrica desde <strong>$15</strong></span>
                <a
                  href={waLink("Hola Óptica Loja, deseo agendar una evaluación optométrica completa (desde $15).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opti-btn opti-btn--verde"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style={{ flexShrink: 0 }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.969 0-3.81-.524-5.4-1.433l-.387-.229-4.012.987.987-3.996-.248-.402A9.942 9.942 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  <span>Agendar por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. BANNER DERIVACIÓN OFTALMOLÓGICA (Diferenciador Radical) ─── */}
      <section className="ev-referral" data-reveal="up">
        <div className="wrap">
          <div className="ev-referral__card">
            <div className="ev-referral__content">
              <span className="badge-clinic">
                <span className="dot-pulse" /> Clínica Oftalmológica Propia
              </span>
              <h2>¿Y si se detecta alguna afección en tus ojos?</h2>
              <p>
                Contamos con clínica oftalmológica de tercer nivel. Si detectamos indicios de <strong>cataratas, glaucoma, queratocono o daño en retina</strong>, te canalizamos de inmediato con nuestros médicos especialistas en el mismo centro.
              </p>
              <div className="ev-referral__actions">
                <Link href="/centro-oftalmologico-loja" className="btn btn--outline-light">
                  Conoce nuestro Centro Oftalmológico →
                </Link>
                <Link href="/diagnostico-oftalmologico-loja" className="btn btn--link-light">
                  Ver tecnología de diagnóstico (Pentacam y OCT) →
                </Link>
              </div>
            </div>
            <div className="ev-referral__img-wrap">
              <img
                src="/examen-visual/derivacion-oftalmologica.webp"
                alt="Centro diagnóstico oftalmológico Óptica Loja"
                className="ev-referral__img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. PREGUNTAS FRECUENTES (1 Visible por defecto + Ver Más) ─── */}
      <section className="ev-faq" data-reveal="up">
        <div className="wrap wrap--narrow">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> PREGUNTAS FRECUENTES
            </span>
            <h2 className="section__title">Resolvemos tus dudas sobre el examen visual</h2>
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

          <div className="ev-faq__more-wrap center">
            <button
              type="button"
              className="btn btn--outline btn--sm ev-faq__btn-toggle"
              onClick={() => setShowAllFaqs(!showAllFaqs)}
            >
              <span>{showAllFaqs ? "Ver menos preguntas" : `Ver más preguntas frecuentes (${faqs.length - 1} más)`}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transform: showAllFaqs ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ─── 6. SECCIÓN INTEGRADA A LA PAR: ECOSISTEMA CONECTADO + CTA FINAL ─── */}
      <section className="ev-hub-section" data-reveal="up">
        <div className="wrap">
          <div className="ev-hub-grid">
            {/* Columna Izquierda: Ecosistema Conectado */}
            <div className="ev-hub-col ev-hub-col--eco">
              <div className="ev-section-header">
                <span className="eyebrow-accent">
                  <span className="dot-pulse" /> TU PRÓXIMO PASO
                </span>
                <h2 className="section__title">El examen visual es la puerta de entrada</h2>
                <p className="section__lead">
                  Un circuito integral donde tu examen de $15 se conecta de inmediato con diagnóstico tecnológico, médicos especialistas y laboratorio propio.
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
                      src="/images/Home/servicio-oftalmologico.jpg"
                      alt="Diagnóstico Tecnológico Pentacam y OCT"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Alta Tecnología</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Si hay sospecha en córnea o retina</span>
                    <h3 className="ev-eco-card__title">Diagnóstico Tecnológico</h3>
                    <p className="ev-eco-card__text">Pentacam HR 3D, OCT y Campimetría en el mismo centro.</p>
                    <span className="ev-eco-card__action">Ver diagnóstico →</span>
                  </div>
                </Link>

                <Link href="/centro-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/marca-personal/equipo-1.jpg"
                      alt="Consulta oftalmológica y cirugías en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Quirófano Propio</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Si requieres médico especialista</span>
                    <h3 className="ev-eco-card__title">Consulta Oftalmológica</h3>
                    <p className="ev-eco-card__text">Dra. Rosemary (Glaucoma) o Dr. Víctor (Retina) y quirófano.</p>
                    <span className="ev-eco-card__action">Ver especialistas →</span>
                  </div>
                </Link>

                <Link href="/terapia-visual-estrabismo-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/Home/servicio-terapia-visual.jpg"
                      alt="Terapia visual para estrabismo y ambliopía en Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Pioneros en Loja</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Si el niño presenta ojo vago</span>
                    <h3 className="ev-eco-card__title">Terapia Visual</h3>
                    <p className="ev-eco-card__text">Rehabilitación binocular para estrabismo y dificultades escolares.</p>
                    <span className="ev-eco-card__action">Ver terapia visual →</span>
                  </div>
                </Link>

                <Link href="/lentes-zeiss-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/Home/servicio-lentes-zeiss.jpg"
                      alt="Lunas ZEISS y laboratorio óptico en Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Lunas Alemanas</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Con tu graduación milimétrica</span>
                    <h3 className="ev-eco-card__title">Lunas ZEISS & Taller</h3>
                    <p className="ev-eco-card__text">Laboratorio propio con tecnología alemana ClearView y BluePro.</p>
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
                <h2 className="ev-cta__title">Tu visión merece atención profesional y sin prisas</h2>
                <p className="ev-cta__desc">
                  Reserva tu horario con nuestros optometristas en Loja. Lun a Vie 09:00 - 19:00 · Sáb 09:00 - 14:00.
                </p>
                <div className="ev-cta__buttons">
                  <a
                    className="btn btn--primary btn--lg btn--full"
                    href={waLink("Hola Óptica Loja, deseo agendar una consulta de Examen Visual Computarizado.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Agendar mi examen por WhatsApp</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <Link href="/lentes-zeiss-loja" className="btn btn--outline btn--full">
                    Explorar Lunas ZEISS y Armazones
                  </Link>
                </div>
                <div className="ev-cta__trust-note">
                  <span>✓ Atención inmediata sin esperas</span>
                  <span>✓ Calibración computarizada</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
