"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { HeroSchedulePill } from "@/components/HeroSchedulePill";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export function BajaVisionView() {
  const [activeDevice, setActiveDevice] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const devices = [
    {
      id: "telescopios",
      name: "Sistemas Telescópicos",
      subtitle: "Para ver televisión, reconocer rostros y letreros lejanos",
      desc: "Dispositivos ópticos montados en armazón o manuales que magnifican la imagen a distancia, permitiendo al paciente recuperar la capacidad de identificar personas a lo lejos o ver la televisión sin esfuerzo.",
      specs: ["Magnificación de 2.5x a 4x", "Montura fija o clip-on sobre tus lentes", "Ideal para actividades sociales y ocio"],
      tag: "Visión de Lejos",
      image: "/baja-vision/dispositivo-telescopico.webp"
    },
    {
      id: "lupas-led",
      name: "Lupas Iluminadas LED de Alta Potencia",
      subtitle: "Para leer textos pequeños, estados de cuenta y recetas médicas",
      desc: "Lentes asféricas de precisión óptica alemana con iluminación LED integrada que elimina sombras, maximizando el contraste para que personas con degeneración macular puedan volver a leer el periódico o firmar cheques.",
      specs: ["Luz LED blanca sin calor", "Campo de aumento amplio y plano", "Opciones de mano o con soporte de lectura"],
      tag: "Lectura & Autonomía",
      image: "/baja-vision/dispositivo-lupa-led.webp"
    },
    {
      id: "filtros",
      name: "Filtros Terapéuticos de Absorción",
      subtitle: "Control del deslumbramiento severo y aumento de contraste",
      desc: "Filtros especiales (ámbar, amarillo o naranja) que bloquean las longitudes de onda cortas causantes del deslumbramiento doloroso, aumentando notablemente la nitidez en exteriores soleados o interiores muy iluminados.",
      specs: ["Bloqueo selectivo de luz azul dañina", "Disminución del tiempo de adaptación luz/sombra", "Mayor confort en fotofobia severa"],
      tag: "Contraste & Confort",
      image: "/baja-vision/dispositivo-filtros-terapeuticos.webp"
    },
    {
      id: "microscopios",
      name: "Lentes Microscópicos & Prismáticos",
      subtitle: "Ampliación de campo cercano sin cansar las manos",
      desc: "Lunas oftálmicas de alta potencia combinadas con prismas especiales que permiten acercar los objetos de lectura a pocos centímetros sin generar tensión en los músculos de convergencia del ojo.",
      specs: ["Manos libres para sostener libros o costura", "Graduación a la distancia focal exacta", "Visión binocular o monocular optimizada"],
      tag: "Trabajo Minucioso",
      image: "/baja-vision/dispositivo-lentes-microscopicos.webp"
    }
  ];

  const currentDevice = devices[activeDevice];

  const targetConditions = [
    {
      condition: "Degeneración Macular (DMRE)",
      detail: "Pérdida de la visión central en adultos mayores. Ayudamos a utilizar la visión periférica o remanente para volver a leer y orientarse.",
      tag: "Retina Central"
    },
    {
      condition: "Glaucoma Avanzado",
      detail: "Reducción concéntrica del campo visual (visión en túnel). Adaptamos ayudas de orientación y contraste para desplazamientos seguros.",
      tag: "Campo Visual"
    },
    {
      condition: "Retinopatía Diabética Severa",
      detail: "Zonas de visión parcheadas o borrosas por hemorragias previas. Optimizamos la iluminación y magnificación para tareas cotidianas.",
      tag: "Patología Vascular"
    },
    {
      condition: "Opacidades Corneales & Cataratas Inoperables",
      detail: "Para pacientes donde la cirugía ya no es opción viable o quedan secuelas corneales. Maximizamos el remanente óptico disponible.",
      tag: "Segmento Anterior"
    }
  ];

  const faqs = [
    {
      q: "¿Qué es exactamente la Baja Visión?",
      a: "Es una limitación visual severa que no se corrige con lentes convencionales ni cirugía, pero donde aún existe un remanente visual útil que puede potenciarse con ayudas ópticas."
    },
    {
      q: "¿Por qué no resignarse ante la pérdida de visión?",
      a: "Porque con lupas LED y telescopios es posible recuperar autonomía: firmar, leer estados de cuenta, ver televisión y reconocer a familiares."
    },
    {
      q: "¿Cómo es la consulta en Óptica Loja?",
      a: "Evaluación pausada de 45 a 60 minutos probando diferentes aumentos, iluminación y filtros terapéuticos en un ambiente sin prisas."
    },
    {
      q: "¿Los familiares pueden acompañar la consulta?",
      a: "Sí, es altamente recomendado para que aprendan a colocar las luces y acompañar al paciente en su hogar."
    }
  ];

  return (
    <div className="bv-page">
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: "Baja Visión & Ayudas Ópticas", path: "/baja-vision-loja" }])} />
      <JsonLd data={faqSchema(faqs)} />

      {/* ─── 1. HERO AL 70% DEL VIEWPORT: Esperanza Visual & Autonomía ─── */}
      <section className="bv-hero hero-service">
        <div className="wrap">
          <div className="bv-hero__grid">
            <div className="bv-hero__content hero-enter-stagger">
              <div className="bv-hero__badges">
                <span className="badge-geriatric">
                  <span className="dot-pulse" /> Rehabilitación Visual & Tercera Edad
                </span>
                <span className="badge-badge">Recuperación de la Autonomía</span>
              </div>

              <h1 className="bv-hero__title">
                Baja Visión & <span className="text-cyan">Ayudas Ópticas en Loja</span>
              </h1>

              <p className="bv-hero__lead">
                Adaptación de lupas iluminadas LED, telescopios y filtros terapéuticos para aprovechar tu remanente visual.
              </p>

              <div className="bv-hero__actions">
                <button
                  type="button"
                  className="btn btn--primary bv-hero__btn"
                  onClick={() => window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"))}
                >
                  <span>Agendar Consulta de Baja Visión</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <a href="#catalogo-ayudas" className="btn btn--outline">
                  Ver dispositivos de ayuda óptica ↓
                </a>
              </div>
              <HeroSchedulePill />

              <div className="bv-hero__trust">
                <div className="bv-trust-item">
                  <strong>Paciencia & Calidez</strong>
                  <span>Consultas pausadas de 45 a 60 minutos</span>
                </div>
                <div className="bv-trust-divider" />
                <div className="bv-trust-item">
                  <strong>Familiares</strong>
                  <span>Capacitación integral para el hogar</span>
                </div>
                <div className="bv-trust-divider" />
                <div className="bv-trust-item">
                  <strong>Tecnología</strong>
                  <span>Sistemas telescópicos y lupas LED</span>
                </div>
              </div>
            </div>

            <div className="bv-hero__media hero-media">
              <div className="bv-hero__card-image">
                <img
                  src={heroSrc("/baja-vision/hero-baja-vision")}
                  srcSet={heroSrcSet("/baja-vision/hero-baja-vision")}
                  sizes={SERVICE_HERO_SIZES}
                  alt="Atención médica y baja visión en Óptica Loja"
                  className="bv-hero__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="bv-hero__floating-card">
                  <div className="bv-floating-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 8v8" />
                      <path d="m8 12 4 4 4-4" />
                    </svg>
                  </div>
                  <div>
                    <strong>Aprovechar el Remanente Visual</strong>
                    <p>Adaptación a la medida para adultos mayores</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. COMPONENTE EXCLUSIVO: VISOR DE DISPOSITIVOS DE ALTA MAGNIFICACIÓN (Layout Horizontal de Fichas) ─── */}
      <section className="bv-devices-section" data-reveal="up" id="catalogo-ayudas">
        <div className="wrap">
          <div className="bv-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> AYUDAS ÓPTICAS ESPECIALES
            </span>
            <h2 className="section__title">Dispositivos para Recuperar tu Visión Cotidiana</h2>
            <p className="section__desc">
              Cada ayuda visual responde a una necesidad puntual. Toca cada opción para ver cómo transforma la calidad de vida:
            </p>
          </div>

          <div className="bv-showcase-container">
            {/* Barra de Selección Superior con Indicador */}
            <div className="bv-device-tabs" role="tablist">
              {devices.map((dev, idx) => (
                <button
                  key={dev.id}
                  type="button"
                  role="tab"
                  aria-selected={activeDevice === idx}
                  className={`bv-tab-chip ${activeDevice === idx ? "is-active" : ""}`}
                  onClick={() => setActiveDevice(idx)}
                >
                  <span className="bv-chip-tag">{dev.tag}</span>
                  <strong>{dev.name}</strong>
                </button>
              ))}
            </div>

            {/* Ficha Descriptiva Amplia de Alto Contraste */}
            <div className="bv-device-card" data-reveal="fade">
              <div className="bv-card-grid">
                <div className="bv-card-info">
                  <span className="badge-geriatric">{currentDevice.tag}</span>
                  <h3 className="bv-card-title">{currentDevice.name}</h3>
                  <p className="bv-card-subtitle">{currentDevice.subtitle}</p>
                  <p className="bv-card-desc">{currentDevice.desc}</p>

                  <div className="bv-specs-list">
                    <strong>Especificaciones Clínicas:</strong>
                    <ul>
                      {currentDevice.specs.map((sp, i) => (
                        <li key={i}>{sp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bv-card-actions">
                    <a
                      href={waLink(`Hola Óptica Loja, deseo consultar sobre el dispositivo de baja visión: ${currentDevice.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <span>Solicitar prueba en consultorio</span>
                    </a>
                  </div>
                </div>

                <div className="bv-card-media">
                  <div className="bv-media-box">
                    <img
                      src={currentDevice.image}
                      alt={currentDevice.name}
                      className="bv-media-img"
                    />
                    <div className="bv-media-badge">
                      <span>✓ Prueba práctica guiada por el especialista</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. CONDICIONES QUE ATENDEMOS (Grid 2x2 Exclusivo de Patologías) ─── */}
      <section className="bv-conditions-section" data-reveal="up">
        <div className="wrap">
          <div className="bv-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> PATOLOGÍAS ASOCIADAS
            </span>
            <h2 className="section__title">Patologías donde la Baja Visión Marca la Diferencia</h2>
            <p className="section__desc">
              Atendemos a pacientes derivados de oftalmología o que ya han sido intervenidos quirúrgicamente:
            </p>
          </div>

          <div className="bv-conditions-grid">
            {targetConditions.map((tc) => (
              <div key={tc.condition} className="bv-condition-card">
                <span className="bv-cond-tag">{tc.tag}</span>
                <h3>{tc.condition}</h3>
                <p>{tc.detail}</p>
                <div className="bv-cond-footer">
                  <a
                    href={waLink(`Hola Óptica Loja, tengo un familiar con ${tc.condition} y busco ayuda visual.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opti-btn opti-btn--verde"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style={{ flexShrink: 0 }}>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.969 0-3.81-.524-5.4-1.433l-.387-.229-4.012.987.987-3.996-.248-.402A9.942 9.942 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                    </svg>
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FAQ ACORDEÓN (1 VISIBLE POR DEFECTO + BOTÓN EXPANDIR) ─── */}
      <section className="bv-faq" data-reveal="up">
        <div className="wrap wrap--narrow">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> PREGUNTAS FRECUENTES
            </span>
            <h2 className="section__title">Dudas sobre la Consulta de Baja Visión</h2>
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

      {/* ─── 5. HUB INTEGRADO A LA PAR: CIRCUITO DE BAJA VISIÓN Y SERVICIOS CONECTADOS ─── */}
      <section className="ev-hub-section" data-reveal="up">
        <div className="wrap">
          <div className="ev-hub-grid">
            {/* Columna Izquierda: Ecosistema Conectado */}
            <div className="ev-hub-col ev-hub-col--eco">
              <span className="eyebrow-accent">
                <span className="dot-pulse" /> CIRCUITO CLÍNICO DE BAJA VISIÓN
              </span>
              <h2 className="ev-hub__title">
                Rehabilitación visual integrada a la medicina ocular
              </h2>
              <p className="ev-hub__desc">
                Conectamos ayudas ópticas con diagnóstico de retina y filtros alemanes.
              </p>
              
              <div className="ecosystem-swipe-notice">
                <span>👉 Desliza para ver los servicios conectados →</span>
              </div>

              <div className="ev-ecosystem__grid">
                {/* Card 1: Diagnóstico Tecnológico */}
                <Link href="/diagnostico-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/diagnostico-oftalmologico/equipo-oct-tomografia.webp" 
                      alt="Diagnóstico Tecnológico OCT y Campimetría" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Mapeo Retina</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Visión residual</span>
                    <h3 className="ev-eco-card__title">Diagnóstico Tecnológico</h3>
                    <p className="ev-eco-card__text">
                      OCT de mácula para mapear tus zonas retinianas sanas.
                    </p>
                    <span className="ev-eco-card__action">Ver diagnóstico →</span>
                  </div>
                </Link>

                {/* Card 2: Consulta Oftalmológica */}
                <Link href="/centro-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/centro-oftalmologico/consulta-oftalmologica.webp" 
                      alt="Oftalmología médica especializada" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Médicos Propios</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Tratamiento médico</span>
                    <h3 className="ev-eco-card__title">Consulta Oftalmológica</h3>
                    <p className="ev-eco-card__text">
                      Control de retinopatía diabética y glaucoma activo.
                    </p>
                    <span className="ev-eco-card__action">Ver especialistas →</span>
                  </div>
                </Link>

                {/* Card 3: Lunas ZEISS */}
                <Link href="/lentes-zeiss-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/lunas-zeiss/hero-lunas-zeiss.webp" 
                      alt="Filtros terapéuticos y lunas ZEISS" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Filtros Médicos</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Alto contraste</span>
                    <h3 className="ev-eco-card__title">Lunas ZEISS & Filtros</h3>
                    <p className="ev-eco-card__text">
                      Filtros de corte terapéutico para reducir deslumbramientos.
                    </p>
                    <span className="ev-eco-card__action">Ver lunas ZEISS →</span>
                  </div>
                </Link>

                {/* Card 4: Examen Visual Computarizado */}
                <Link href="/examen-visual-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/examen-visual/hero-examen-visual.webp" 
                      alt="Refracción y agudeza visual" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Refracción $15</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Punto de partida</span>
                    <h3 className="ev-eco-card__title">Examen Computarizado</h3>
                    <p className="ev-eco-card__text">
                      Graduación previa de $15 antes de añadir magnificación.
                    </p>
                    <span className="ev-eco-card__action">Ver examen visual →</span>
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
                  Tu visión merece tiempo, paciencia y tecnología
                </h2>
                <p className="ev-cta__desc">
                  Evaluaciones personalizadas de 45 a 60 minutos con nuestros especialistas en baja visión. Acompañamos al paciente y capacitamos a su familia.
                </p>

                <div className="ev-cta__buttons">
                  <a
                    className="btn btn--primary btn--lg btn--full"
                    href={waLink("Hola Óptica Loja, deseo agendar una Consulta de Baja Visión y Ayudas Ópticas en la matriz.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Agendar Consulta por WhatsApp</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <a href="#catalogo-ayudas" className="btn btn--outline btn--full">
                    Explorar Lupas y Telescopios
                  </a>
                </div>

                <div className="ev-cta__trust-note">
                  <span>✓ Sesión práctica con dispositivos reales</span>
                  <span>✓ Asesoría directa para familiares y cuidadores</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
