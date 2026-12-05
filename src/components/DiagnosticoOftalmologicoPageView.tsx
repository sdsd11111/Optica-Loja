"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback } from "react";
import { waLink } from "@/lib/site";
import { HeroSchedulePill } from "@/components/HeroSchedulePill";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

interface EquipoDiagnostico {
  id: string;
  nombre: string;
  etiqueta: string;
  subtitulo: string;
  categoria: string;
  acronimo: string;
  imagen: string;
  queEs: string;
  aplicaciones: string[];
  duracion: string;
  requiereDilatacion: string;
  entrega: string;
  especialista: string;
  waMensaje: string;
}

const EQUIPOS: EquipoDiagnostico[] = [
  {
    id: "pentacam",
    nombre: "Pentacam® HR Scheimpflug 3D",
    etiqueta: "Tomografía Corneal",
    subtitulo: "Mapeo tridimensional rotacional de la córnea y segmento anterior",
    categoria: "Córnea, Queratocono & Pre-Quirúrgico",
    acronimo: "PENTACAM",
    imagen: "/diagnostico-oftalmologico/equipo-pentacam-hr.webp",
    queEs: "Utiliza una cámara Scheimpflug rotacional para capturar hasta 50 imágenes en hendidura de alta resolución en solo 2 segundos. Genera un modelo 3D milimétrico que evalúa la superficie anterior, posterior, espesor corneal (paquimetría óptica) y cámara anterior completa.",
    aplicaciones: [
      "Detección y estadificación precoz de Queratocono y ectasias corneales.",
      "Evaluación pre-quirúrgica obligatoria para Cirugía Refractiva Láser (LASIK/PRK) o lentes ICL.",
      "Cálculo preciso de lentes de contacto especiales (rígidos permeables y esclerales).",
      "Medición de profundidad de cámara anterior para prevención de cierre angular en glaucoma."
    ],
    duracion: "5 a 8 minutos",
    requiereDilatacion: "No requiere gotas para dilatar",
    entrega: "Informe digital e impreso en 24h",
    especialista: "Opt. Fernando Lomas (Optometría & Diagnóstico Corneal)",
    waMensaje: "Hola Óptica Loja, deseo agendar un estudio con Pentacam HR (tomografía corneal)."
  },
  {
    id: "oct",
    nombre: "OCT Tomografía de Coherencia Óptica",
    etiqueta: "Retina & Glaucoma",
    subtitulo: "Escaneo microscópico no invasivo de capas celulares retinianas y nervio óptico",
    categoria: "Retina, Mácula & Diagnóstico Precoz de Glaucoma",
    acronimo: "OCT",
    imagen: "/diagnostico-oftalmologico/equipo-oct-tomografia.webp",
    queEs: "Tecnología de interferometría óptica que funciona como una ecografía de luz con resolución micrométrica (5 a 7 micras). Permite observar corte por corte las diez capas celulares de la retina, el espesor macular y la capa de fibras nerviosas del nervio óptico.",
    aplicaciones: [
      "Diagnóstico precoz de Glaucoma antes de que se produzca pérdida del campo visual.",
      "Degeneración Macular Asociada a la Edad (DMAE seca y húmeda).",
      "Edema macular diabético y retinopatía hipertensiva.",
      "Detección de agujeros maculares, membranas epirretinianas y tracciones vitreorretinianas."
    ],
    duracion: "10 minutos",
    requiereDilatacion: "Según indicación médica (mayormente sin dilatación)",
    entrega: "Informe con gráficos de desviación normativa en 24h",
    especialista: "Dra. Rosemary Guamán & Dr. Víctor Lomas (Glaucoma y Retina)",
    waMensaje: "Hola Óptica Loja, deseo agendar una Tomografía OCT de retina o nervio óptico."
  },
  {
    id: "campimetria",
    nombre: "Campimetría Computarizada Humphrey",
    etiqueta: "Campo Visual",
    subtitulo: "Perimetría automatizada para el estudio de la sensibilidad retiniana",
    categoria: "Glaucoma & Neuro-Oftalmología",
    acronimo: "CAMPO VISUAL",
    imagen: "/diagnostico-oftalmologico/equipo-campimetria-humphrey.webp",
    queEs: "Examen estandarizado a nivel mundial que evalúa con precisión matemática el campo de visión periférico y central. Mediante estímulos lumínicos de intensidad variable, traza un mapa topográfico de las pérdidas visuales que el paciente no percibe en etapas tempranas.",
    aplicaciones: [
      "Seguimiento y control evolutivo de la progresión de Glaucoma.",
      "Evaluación de secuelas por accidentes cerebrovasculares (ACV) y tumores de la vía óptica.",
      "Diagnóstico de neuropatías ópticas inflamatorias, isquémicas o compresivas.",
      "Control de toxicidad farmacológica ocular (ej. hidroxicloroquina o cloroquina)."
    ],
    duracion: "15 a 20 minutos por ambos ojos",
    requiereDilatacion: "No requiere dilatación de pupila",
    entrega: "Informe analítico Humphrey impreso y digital en 24h",
    especialista: "Dra. Rosemary Guamán (Glaucomatóloga)",
    waMensaje: "Hola Óptica Loja, deseo agendar un estudio de Campimetría Computarizada (campo visual)."
  },
  {
    id: "retinografia",
    nombre: "Retinografía Digital HD",
    etiqueta: "Fondo Ocular",
    subtitulo: "Fotografía clínica digital de alta resolución de la retina y vasos",
    categoria: "Vigilancia Diabética & Fondo de Ojo",
    acronimo: "RETINA HD",
    imagen: "/diagnostico-oftalmologico/equipo-retinografia-digital.webp",
    queEs: "Captura fotográfica de ultra alta definición de la retina, la papila óptica, los vasos sanguíneos y la coroides. Genera un registro visual exacto que permite comparar objetivamente cambios microscópicos año tras año.",
    aplicaciones: [
      "Monitoreo de pacientes con Diabetes Mellitus (microaneurismas y hemorragias).",
      "Seguimiento de Retinopatía Hipertensiva y cruces arteriovenosos.",
      "Detección y control fotográfico de névos (lunares) y lesiones pigmentadas en coroides.",
      "Archivo histórico de imágenes para interconsulta médica."
    ],
    duracion: "5 minutos",
    requiereDilatacion: "No invasivo; dilatación opcional según protocolo",
    entrega: "Fotografías de alta resolución impresas y enviadas al correo/WhatsApp",
    especialista: "Dr. Víctor Lomas (Retinólogo)",
    waMensaje: "Hola Óptica Loja, deseo agendar una Retinografía digital de fondo de ojo."
  },
  {
    id: "biometria",
    nombre: "Biometría Óptica & Cálculo de LIO",
    etiqueta: "Pre-Catarata",
    subtitulo: "Medición interferométrica para selección del lente intraocular",
    categoria: "Cirugía de Catarata & Lentes Intraoculares",
    acronimo: "LIO LASER",
    imagen: "/diagnostico-oftalmologico/equipo-biometria-lio.webp",
    queEs: "Medición láser de alta exactitud que registra la longitud axial del globo ocular, la curvatura corneal y la profundidad de la cámara anterior con margen de error inferior a 0.01 mm para calcular la potencia exacta del lente artificial a implantar en cirugía de catarata.",
    aplicaciones: [
      "Cálculo matemático de Lentes Intraoculares (LIO) monofocales, tóricos y multifocales.",
      "Prevención de sorpresas refractivas (graduaciones residuales no deseadas) post-cirugía.",
      "Estudio diagnóstico previo indispensable para pacientes que van a operarse de catarata.",
      "Medición de longitud axial en control de progresión de miopía en niños."
    ],
    duracion: "10 minutos",
    requiereDilatacion: "No requiere dilatación",
    entrega: "Fórmulas biométricas de última generación (Barrett / Kane) en 24h",
    especialista: "Dr. Víctor Lomas (Cirujano de Catarata y Retina)",
    waMensaje: "Hola Óptica Loja, deseo agendar una Biometría y cálculo de lente intraocular para catarata."
  },
  {
    id: "yag-laser",
    nombre: "YAG Láser (Capsulotomía)",
    etiqueta: "Tratamiento Ambulatorio",
    subtitulo: "Pulso láser fotodisruptor para opacidad de cápsula posterior",
    categoria: "Post-Catarata & Procedimientos en Consultorio",
    acronimo: "YAG LASER",
    imagen: "/diagnostico-oftalmologico/equipo-yag-laser.webp",
    queEs: "Procedimiento terapéutico que utiliza pulsos ultracortos de luz concentrada para crear una micro-apertura limpia en la cápsula del cristalino opacificada tras una cirugía de catarata previa ('catarata secundaria'), devolviendo la visión nítida al instante.",
    aplicaciones: [
      "Tratamiento de visión nublada o velo visual meses o años después de operar catarata.",
      "Iridotomía periférica con láser para prevención o tratamiento de glaucoma de ángulo estrecho.",
      "Procedimiento 100% ambulatorio realizado en gabinete en menos de 10 minutos.",
      "Sin cortes, sin incisiones, sin dolor y con reincorporación inmediata."
    ],
    duracion: "5 a 10 minutos",
    requiereDilatacion: "Requiere gotas previas para preparar el ojo",
    entrega: "Procedimiento resolutivo inmediato en la misma sesión",
    especialista: "Dr. Víctor Lomas & Dra. Rosemary Guamán",
    waMensaje: "Hola Óptica Loja, deseo consultar sobre el tratamiento con YAG Láser."
  }
];

export function DiagnosticoOftalmologicoPageView() {
  const [selectedEquipo, setSelectedEquipo] = useState<string>("pentacam");
  const [activeStep, setActiveStep] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [centeredTabIdx, setCenteredTabIdx] = useState(0);
  const [dlfCompareTab, setDlfCompareTab] = useState<number>(1);
  const [dlfPatologiaTab, setDlfPatologiaTab] = useState<number>(0);

  const tabsScrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /* IntersectionObserver: detecta qué card está centrada en el scroll */
  useEffect(() => {
    const container = tabsScrollRef.current;
    if (!container) return;
    const observers: IntersectionObserver[] = [];
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            setCenteredTabIdx(idx);
            setSelectedEquipo(EQUIPOS[idx].id);
          }
        },
        { root: container, threshold: 0.6 }
      );
      obs.observe(card);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* Scroll suave al hacer click en dot o en card */
  const goToTab = useCallback((idx: number) => {
    cardRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setSelectedEquipo(EQUIPOS[idx].id);
  }, []);

  const currentEquipo = EQUIPOS.find((e) => e.id === selectedEquipo) || EQUIPOS[0];

  const pasosEcosistema = [
    {
      num: "01",
      titulo: "Refracción de Entrada en Óptica Loja",
      sub: "Atención accesible en calle 10 de Agosto",
      costo: "$15 aproximadamente",
      descripcion:
        "El paciente ingresa para revisar su graduación con nuestros optómetras. Si su agudeza visual no alcanza el 100% con lunas o se observa sospecha de hipertensión intraocular, cornea anormal o fondo de ojo alterado, se activa el circuito clínico de inmediato sin esperas.",
      icono: "👁️",
      link: "/examen-visual-loja",
      linkText: "Ver Examen Visual"
    },
    {
      num: "02",
      titulo: "Centro de Diagnóstico Tecnológico",
      sub: "Aparatología de tercer nivel en el mismo centro",
      costo: "Según estudio indicado",
      descripcion:
        "Sin enviar al paciente a otra ciudad, se ejecutan estudios objetivos inmediatos: Pentacam HR para mapas corneales 3D, Tomografía OCT para capas de retina y nervio óptico, o Campimetría Humphrey para descartar pérdida de campo visual.",
      icono: "🔬",
      link: "#showroom",
      linkText: "Explorar Equipos"
    },
    {
      num: "03",
      titulo: "Interconsulta Médica Oftalmológica",
      sub: "Dra. Rosemary Guamán & Dr. Víctor Lomas",
      costo: "$50 consulta especializada",
      descripcion:
        "Con los exámenes tomográficos en mano, el paciente es evaluado por médicos con subespecialidad: la Dra. Rosemary Guamán para Glaucoma o el Dr. Víctor Lomas para Retina y Vítreo. Se establece un diagnóstico médico certero y tratamiento formal.",
      icono: "🩺",
      link: "/centro-oftalmologico-loja",
      linkText: "Conocer Médicos"
    },
    {
      num: "04",
      titulo: "Resolución Quirúrgica en Quirófano Propio",
      sub: "Lomas Visión & Quirófano Quirúrgico",
      costo: "Según procedimiento",
      descripcion:
        "Si la patología requiere cirugía (catarata, pterigión complejo, vitrectomía o reparación de traumatismos de urgencia), contamos con quirófano propio habilitado para operar de inmediato, brindando continuidad clínica completa de principio a fin.",
      icono: "🏥",
      link: "/centro-oftalmologico-loja",
      linkText: "Ver Quirófano"
    },
    {
      num: "05",
      titulo: "Laboratorio ZEISS, Terapia & Baja Visión",
      sub: "Rehabilitación visual integral",
      costo: "Servicios personalizados",
      descripcion:
        "El paciente que no requiere cirugía es derivado a nuestras áreas de alta especialidad: Laboratorio Óptico con tecnología alemana ZEISS, Terapia Visual para estrabismo y ambliopía en niños, lentes de contacto especiales para queratocono o ayudas de Baja Visión para daño macular.",
      icono: "⚡",
      link: "/lentes-zeiss-loja",
      linkText: "Ver Soluciones Ópticas"
    }
  ];

  const faqs = [
    {
      q: "¿Atienden órdenes de médicos externos o del IESS/MSP?",
      a: "Sí. Realizamos el estudio y entregamos el informe completo con mapas topográficos para tu médico remitente en 24h."
    },
    {
      q: "¿Cuánto demoran los resultados de Pentacam u OCT?",
      a: "Se entregan en formato impreso y digital PDF de alta resolución en un plazo máximo de 24 horas."
    },
    {
      q: "¿Los exámenes de diagnóstico duelen o molestan?",
      a: "No. Pentacam, OCT y campimetría son estudios ópticos no invasivos por luz: no tocan el ojo ni causan dolor."
    },
    {
      q: "¿Necesito llevar acompañante para el estudio?",
      a: "Para la mayoría de estudios no se dilata la pupila. Solo si se requiere dilatación de retina se aconseja venir acompañado."
    },
    {
      q: "¿Qué diferencia hay entre un examen visual y un Pentacam?",
      a: "El examen mide dioptrías para lentes; el Pentacam es un tomógrafo 3D que analiza la curvatura y grosor corneal para descartar queratocono."
    }
  ];

  return (
    <div className="diag-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", path: "/" },
          { name: "Diagnóstico Oftalmológico", path: "/diagnostico-oftalmologico-loja" }
        ])}
      />
      <JsonLd data={faqSchema(faqs)} />

      {/* ─── 1. HERO AL 70% DEL VIEWPORT: TECNOLOGÍA CLÍNICA DE TERCER NIVEL ─── */}
      <section className="diag-hero hero-service">
        <div className="wrap">
          <div className="diag-hero__grid">
            <div className="diag-hero__content hero-enter-stagger">
              <div className="diag-hero__badges">
                <span className="badge-tech">
                  <span className="dot-pulse" /> Pentacam® HR · OCT · Campimetría
                </span>
                <span className="badge-sub">Referencia Diagnóstica en Loja</span>
              </div>

              <h1 className="diag-hero__title">
                Diagnóstico Oftalmológico <span className="text-cyan">de Alta Resolución</span>
              </h1>

              <p className="diag-hero__lead">
                Mapeo 3D de córnea, retina y nervio óptico con Pentacam HR y tomografía OCT en calle 10 de Agosto.
              </p>

              <div className="diag-hero__actions">
                <button
                  type="button"
                  className="btn btn--primary diag-hero__btn"
                  onClick={() => window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"))}
                >
                  <span>Agendar Estudio</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>

                <a href="#showroom" className="btn btn--outline">
                  <span>Ver Equipos ↓</span>
                </a>
              </div>
              <HeroSchedulePill />

              <div className="diag-hero__specs-strip">
                <div className="diag-spec-item">
                  <strong>Pentacam® HR</strong>
                  <span>Tomografía corneal rotacional 3D</span>
                </div>
                <div className="diag-spec-divider" />
                <div className="diag-spec-item">
                  <strong>OCT Espectral</strong>
                  <span>Cortes retinianos a nivel celular</span>
                </div>
                <div className="diag-spec-divider" />
                <div className="diag-spec-item">
                  <strong>Órdenes Externas</strong>
                  <span>Atención a derivaciones IESS/MSP/Privados</span>
                </div>
              </div>
            </div>

            <div className="diag-hero__media hero-media">
              <div className="diag-hero__card-preview">
                <div className="diag-hero__scan-overlay">
                  <span className="scan-line" />
                  <span className="diag-tag-chip">Mapeo Tomográfico Activo</span>
                </div>
                <img
                  src={heroSrc("/diagnostico-oftalmologico/hero-diagnostico-oftalmologico")}
                  srcSet={heroSrcSet("/diagnostico-oftalmologico/hero-diagnostico-oftalmologico")}
                  sizes={SERVICE_HERO_SIZES}
                  alt="Centro de Diagnóstico Oftalmológico Óptica Loja - Pentacam HR y OCT"
                  className="diag-hero__img"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="diag-hero__caption">
                  <div className="caption-dot" />
                  <div>
                    <strong>Centro Tecnológico Lomas Visión & Óptica Loja</strong>
                    <span>Calle 10 de Agosto · Equipamiento completo en un solo lugar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. EL ECOSISTEMA CONECTADO: CÓMO TODO ESTÁ ARTICULADO (AUDIO DEL CLIENTE) ─── */}
      <section className="diag-ecosystem" data-reveal="up" id="ecosistema">
        <div className="wrap">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> EL CIRCUITO CLÍNICO INTEGRAL
            </span>
            <h2 className="section__title">¿Cómo está todo conectado en Óptica Loja?</h2>
            <p className="section__lead">
              Tal como explicó Fernando Lomas, no somos una tienda aislada de lentes ni una clínica desconectada: somos un ecosistema articulado donde cada paso del paciente tiene respaldo tecnológico y resolución médica inmediata.
            </p>
          </div>

          {/* Stepper interactivo del ecosistema */}
          <div className="eco-stepper">
            <div className="eco-stepper__nav">
              {pasosEcosistema.map((step, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`eco-nav-btn ${activeStep === idx ? "is-active" : ""}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <span className="eco-nav-num">{step.num}</span>
                  <span className="eco-nav-title">{step.titulo}</span>
                </button>
              ))}
            </div>

            <div className="eco-stepper__detail">
              <div className="eco-card">
                <div className="eco-card__badge-row">
                  <span className="badge-pill">Fase {pasosEcosistema[activeStep].num} del Ecosistema</span>
                  <span className="badge-cost">{pasosEcosistema[activeStep].costo}</span>
                </div>

                <div className="eco-card__main">
                  <div className="eco-card__icon">{pasosEcosistema[activeStep].icono}</div>
                  <div>
                    <h3 className="eco-card__title">{pasosEcosistema[activeStep].titulo}</h3>
                    <p className="eco-card__sub">{pasosEcosistema[activeStep].sub}</p>
                  </div>
                </div>

                <p className="eco-card__desc">{pasosEcosistema[activeStep].descripcion}</p>

                <div className="eco-card__footer">
                  <Link href={pasosEcosistema[activeStep].link} className="eco-card__link">
                    <span>{pasosEcosistema[activeStep].linkText}</span>
                    <span>→</span>
                  </Link>

                  <a
                    href={waLink(`Hola Óptica Loja, deseo consultar sobre ${pasosEcosistema[activeStep].titulo}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    Consultar este servicio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. SHOWROOM INTERACTIVO DE APARATOLOGÍA MÉDICA DE ALTA RESOLUCIÓN ─── */}
      <section className="diag-showroom" data-reveal="up" id="showroom">
        <div className="wrap">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> EQUIPAMIENTO DE TERCER NIVEL
            </span>
            <h2 className="section__title">Nuestra Aparatología Diagnóstica</h2>
            <p className="section__lead">
              Selecciona cada equipo médico para conocer qué analiza, qué patologías detecta con anticipación y cómo preparamos tu reporte clínico.
            </p>
          </div>

          {/* Scroll outer — en móvil actúa como carrusel con snap */}
          <div className="diag-tabs-scroll-outer" ref={tabsScrollRef}>
            <div className="diag-tabs-bar">
              {EQUIPOS.map((eq, idx) => (
                <button
                  key={eq.id}
                  ref={(el) => { cardRefs.current[idx] = el; }}
                  type="button"
                  className={`diag-tab-card ${selectedEquipo === eq.id ? "is-active" : ""} ${centeredTabIdx === idx ? "is-centered" : ""}`}
                  onClick={() => { setSelectedEquipo(eq.id); goToTab(idx); }}
                  aria-pressed={selectedEquipo === eq.id}
                >
                  <div className="diag-tab-card__img-wrap">
                    <img
                      src={eq.imagen}
                      alt={eq.nombre}
                      className="diag-tab-card__img"
                      loading="lazy"
                    />
                    {selectedEquipo === eq.id && (
                      <span className="diag-tab-card__check" aria-hidden="true">✓</span>
                    )}
                  </div>
                  <div className="diag-tab-card__body">
                    <span className="diag-tab-card__label">{eq.etiqueta}</span>
                    <span className="diag-tab-card__name">{eq.acronimo}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Dot indicators — solo visibles en móvil */}
          <div className="diag-tabs-dots" aria-hidden="true">
            {EQUIPOS.map((eq, idx) => (
              <button
                key={eq.id}
                type="button"
                className={`diag-tabs-dot${centeredTabIdx === idx ? " is-centered" : ""}${eq.id === selectedEquipo ? " is-selected" : ""}`}
                onClick={() => goToTab(idx)}
                aria-label={`Ver ${eq.etiqueta}`}
              />
            ))}
          </div>

          {/* Ficha técnica interactiva del equipo activo */}
          <div className="diag-card-active">
            <div className="diag-card-active__header">
              <div className="diag-card-title-group">
                <span className="diag-cat-badge">{currentEquipo.categoria}</span>
                <h3 className="diag-active-title">{currentEquipo.nombre}</h3>
                <p className="diag-active-sub">{currentEquipo.subtitulo}</p>
              </div>

              <div className="diag-card-acronym">
                <span>{currentEquipo.acronimo}</span>
              </div>
            </div>

            <div className="diag-card-active__grid">
              <div className="diag-active-col">
                <div className="diag-info-box">
                  <h4>¿En qué consiste el estudio?</h4>
                  <p>{currentEquipo.queEs}</p>
                </div>

                <div className="diag-info-box">
                  <h4>¿Para qué patologías o diagnósticos se utiliza?</h4>
                  <ul className="diag-checklist">
                    {currentEquipo.aplicaciones.map((app, i) => (
                      <li key={i}>
                        <span className="check-bullet">✓</span>
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="diag-active-col diag-active-col--spec">
                <div className="diag-spec-box">
                  <h4>Protocolo y Detalles Clínicos</h4>
                  <div className="diag-spec-row">
                    <span className="spec-label">Duración aproximada:</span>
                    <span className="spec-val">{currentEquipo.duracion}</span>
                  </div>
                  <div className="diag-spec-row">
                    <span className="spec-label">Preparación / Dilatación:</span>
                    <span className="spec-val">{currentEquipo.requiereDilatacion}</span>
                  </div>
                  <div className="diag-spec-row">
                    <span className="spec-label">Tiempo de entrega:</span>
                    <span className="spec-val">{currentEquipo.entrega}</span>
                  </div>
                  <div className="diag-spec-row">
                    <span className="spec-label">Especialista a cargo:</span>
                    <span className="spec-val">{currentEquipo.especialista}</span>
                  </div>

                  <div className="diag-cta-box">
                    <a
                      href={waLink(currentEquipo.waMensaje)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opti-btn opti-btn--verde"
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      <span>Agendar estudio de {currentEquipo.nombre.split(" ")[0]}</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </a>
                    <span className="diag-cta-note">Atención de lunes a sábado previa cita en sede central.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. SIN VIAJES A CUENCA — POSICIONAMIENTO ESTRATÉGICO ─── */}
      <section className="diag-loja-first" data-reveal="up">
        <div className="wrap">

          {/* Cabecera */}
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> SOLO EN LOJA
            </span>
            <h2 className="section__title">
              Ya no tienes que viajar a Cuenca.<br />
              <span className="text-primary">Todo está aquí, en la 10 de Agosto.</span>
            </h2>
            <p className="section__lead">
              Antes, un Pentacam o una tomografía OCT en Loja era imposible. Los pacientes perdían días y dinero viajando a Cuenca o Guayaquil esperando semanas por un turno.
              Hoy, Óptica Loja tiene la misma aparatología —o mejor— que el IESS, a 20 minutos de tu casa.
            </p>
          </div>

          {/* Tabs móviles para Comparativa */}
          <div className="dlf-mobile-tabs" role="tablist" aria-label="Comparativa Antes y Ahora">
            <button
              type="button"
              role="tab"
              aria-selected={dlfCompareTab === 0}
              className={`dlf-mobile-tab ${dlfCompareTab === 0 ? "is-active" : ""}`}
              onClick={() => setDlfCompareTab(0)}
            >
              🚌 Antes
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dlfCompareTab === 1}
              className={`dlf-mobile-tab ${dlfCompareTab === 1 ? "is-active" : ""}`}
              onClick={() => setDlfCompareTab(1)}
            >
              ✅ Ahora
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dlfCompareTab === 2}
              className={`dlf-mobile-tab ${dlfCompareTab === 2 ? "is-active" : ""}`}
              onClick={() => setDlfCompareTab(2)}
            >
              🩺 Médicos
            </button>
          </div>

          {/* Comparativa Antes / Ahora / Respaldo */}
          <div className="dlf-compare-grid">
            <div className={`dlf-compare-card dlf-compare-card--before ${dlfCompareTab === 0 ? "is-mobile-active" : ""}`}>
              <div className="dlf-compare-icon">🚌</div>
              <span className="dlf-compare-label dlf-compare-label--before">Antes</span>
              <h3 className="dlf-compare-title">Semanas de espera y viajes a Cuenca</h3>
              <ul className="dlf-compare-list">
                <li>Turno de 2 a 4 semanas para Pentacam u OCT</li>
                <li>Viaje de 4 horas ida y vuelta</li>
                <li>Costo del transporte y estadía</li>
                <li>Informe entregado días después</li>
              </ul>
            </div>

            <div className={`dlf-compare-card dlf-compare-card--now ${dlfCompareTab === 1 ? "is-mobile-active" : ""}`}>
              <div className="dlf-compare-icon">✅</div>
              <span className="dlf-compare-label dlf-compare-label--now">Ahora en Óptica Loja</span>
              <h3 className="dlf-compare-title">Diagnóstico completo el mismo día</h3>
              <ul className="dlf-compare-list">
                <li>Pentacam HR, OCT y Campimetría sin salir de Loja</li>
                <li>Informe digital e impreso en 24 horas</li>
                <li>Sin dilatación en la mayoría de exámenes</li>
                <li>Atendemos órdenes de IESS, MSP y médicos privados</li>
              </ul>
            </div>

            <div className={`dlf-compare-card dlf-compare-card--doctors ${dlfCompareTab === 2 ? "is-mobile-active" : ""}`}>
              <div className="dlf-compare-icon">🩺</div>
              <span className="dlf-compare-label dlf-compare-label--doctors">Respaldo médico</span>
              <h3 className="dlf-compare-title">Especialistas propios que interpretan tu mapa</h3>
              <div className="dlf-doctors-row">
                <div className="dlf-doctor-chip">
                  <img
                    src="/images/dr. rosemary.webp"
                    alt="Dra. Rosemary Guamán"
                    className="dlf-doctor-avatar"
                    loading="lazy"
                  />
                  <div>
                    <strong>Dra. Rosemary Guamán</strong>
                    <span>Glaucomatóloga · +25 años</span>
                  </div>
                </div>
                <div className="dlf-doctor-chip">
                  <img
                    src="/images/dr. victor lomas.webp"
                    alt="Dr. Víctor Lomas"
                    className="dlf-doctor-avatar"
                    loading="lazy"
                  />
                  <div>
                    <strong>Dr. Víctor Lomas</strong>
                    <span>Retinólogo &amp; Cirujano</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Patologías que detectamos — 3 tarjetas con imagen */}
          <div className="dlf-patologia-header">
            <span className="eyebrow-accent" style={{ justifyContent: "center", display: "flex" }}>
              <span className="dot-pulse" /> LO QUE DETECTAMOS A TIEMPO
            </span>
            <p className="dlf-patologia-lead">
              Estas tres condiciones se tratan con éxito cuando se detectan a tiempo. La clave es el estudio correcto con el equipo correcto.
            </p>
          </div>

          {/* Tabs móviles para Patologías */}
          <div className="dlf-mobile-tabs" role="tablist" aria-label="Patologías detectadas">
            <button
              type="button"
              role="tab"
              aria-selected={dlfPatologiaTab === 0}
              className={`dlf-mobile-tab ${dlfPatologiaTab === 0 ? "is-active" : ""}`}
              onClick={() => setDlfPatologiaTab(0)}
            >
              Queratocono
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dlfPatologiaTab === 1}
              className={`dlf-mobile-tab ${dlfPatologiaTab === 1 ? "is-active" : ""}`}
              onClick={() => setDlfPatologiaTab(1)}
            >
              Glaucoma
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dlfPatologiaTab === 2}
              className={`dlf-mobile-tab ${dlfPatologiaTab === 2 ? "is-active" : ""}`}
              onClick={() => setDlfPatologiaTab(2)}
            >
              Catarata
            </button>
          </div>

          <div className="dlf-patologia-grid">
            <div className={`dlf-patologia-card ${dlfPatologiaTab === 0 ? "is-mobile-active" : ""}`}>
              <div className="dlf-patologia-img-wrap">
                <img
                  src="/diagnostico-oftalmologico/equipo-pentacam-hr.webp"
                  alt="Detección de Queratocono con Pentacam HR"
                  className="dlf-patologia-img"
                  loading="lazy"
                />
                <span className="dlf-patologia-equipo-tag">Pentacam® HR</span>
              </div>
              <div className="dlf-patologia-body">
                <h4 className="dlf-patologia-name">Queratocono</h4>
                <p className="dlf-patologia-desc">
                  Deformación progresiva de la córnea que hace que las gafas dejen de dar nitidez. El Pentacam lo detecta en etapa 0 —antes de que se note— con un mapa 3D de 50 imágenes en 2 segundos.
                </p>
                <div className="dlf-patologia-cta">
                  <a href="#showroom" className="dlf-patologia-link">Ver Pentacam HR →</a>
                </div>
              </div>
            </div>

            <div className={`dlf-patologia-card ${dlfPatologiaTab === 1 ? "is-mobile-active" : ""}`}>
              <div className="dlf-patologia-img-wrap">
                <img
                  src="/diagnostico-oftalmologico/equipo-oct-tomografia.webp"
                  alt="Diagnóstico de Glaucoma con OCT"
                  className="dlf-patologia-img"
                  loading="lazy"
                />
                <span className="dlf-patologia-equipo-tag">OCT + Campimetría</span>
              </div>
              <div className="dlf-patologia-body">
                <h4 className="dlf-patologia-name">Glaucoma</h4>
                <p className="dlf-patologia-desc">
                  El ladrón silencioso de la visión. La OCT detecta pérdida de fibras nerviosas hasta 6 años antes de que el paciente note síntomas. La Campimetría Humphrey cuantifica la progresión.
                </p>
                <div className="dlf-patologia-cta">
                  <a href="#showroom" className="dlf-patologia-link">Ver OCT →</a>
                </div>
              </div>
            </div>

            <div className={`dlf-patologia-card ${dlfPatologiaTab === 2 ? "is-mobile-active" : ""}`}>
              <div className="dlf-patologia-img-wrap">
                <img
                  src="/diagnostico-oftalmologico/equipo-biometria-lio.webp"
                  alt="Biometría para Catarata"
                  className="dlf-patologia-img"
                  loading="lazy"
                />
                <span className="dlf-patologia-equipo-tag">Biometría LIO</span>
              </div>
              <div className="dlf-patologia-body">
                <h4 className="dlf-patologia-name">Pre-cirugía de Catarata</h4>
                <p className="dlf-patologia-desc">
                  Antes de operarte de catarata, necesitas una Biometría que calcule el lente artificial exacto para tu ojo. Sin ella, existe riesgo de quedar con graduación residual. La hacemos aquí, el mismo día.
                </p>
                <div className="dlf-patologia-cta">
                  <a href="#showroom" className="dlf-patologia-link">Ver Biometría →</a>
                </div>
              </div>
            </div>
          </div>

          {/* CTA final de la sección */}
          <div className="dlf-section-cta">
            <a
              href={waLink("Hola Óptica Loja, deseo agendar un estudio diagnóstico (Pentacam / OCT / Campimetría) en Loja.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--lg"
            >
              <span>Agendar mi Estudio Diagnóstico</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <p className="dlf-cta-note">Sin fila · Mismo día · Resultados en 24h</p>
          </div>

        </div>
      </section>

      {/* ─── 5. FAQ ACORDEÓN DIAGNÓSTICO (1 VISIBLE POR DEFECTO + BOTÓN EXPANDIR) ─── */}
      <section className="diag-faq" data-reveal="up">
        <div className="wrap wrap--narrow">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> PREGUNTAS FRECUENTES
            </span>
            <h2 className="section__title">Dudas sobre tus Estudios Diagnósticos</h2>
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

      {/* ─── 6. HUB INTEGRADO A LA PAR: CIRCUITO DIAGNÓSTICO Y SERVICIOS CONECTADOS ─── */}
      <section className="ev-hub-section" data-reveal="up">
        <div className="wrap">
          <div className="ev-hub-grid">
            {/* Columna Izquierda: Ecosistema Conectado */}
            <div className="ev-hub-col ev-hub-col--eco">
              <span className="eyebrow-accent">
                <span className="dot-pulse" /> CIRCUITO CLÍNICO CONECTADO
              </span>
              <h2 className="ev-hub__title">
                Tecnología diagnóstica conectada a cada tratamiento
              </h2>
              <p className="ev-hub__desc">
                Resultados con interconsulta médica inmediata y quirófano propio en la misma sede.
              </p>
              
              <div className="ecosystem-swipe-notice">
                <span>👉 Desliza para ver los servicios conectados →</span>
              </div>

              <div className="ev-ecosystem__grid">
                {/* Card 1: Centro Oftalmológico & Quirófano */}
                <Link href="/centro-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/images/Home/servicio-oftalmologico.jpg" 
                      alt="Centro Oftalmológico y Quirófano en Óptica Loja" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Médicos Propios</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Interconsulta y cirugía</span>
                    <h3 className="ev-eco-card__title">Centro Oftalmológico</h3>
                    <p className="ev-eco-card__text">
                      Valoración con Dra. Rosemary (Glaucoma) o Dr. Víctor (Retina).
                    </p>
                    <span className="ev-eco-card__action">Ver especialistas →</span>
                  </div>
                </Link>

                {/* Card 2: Examen Computarizado */}
                <Link href="/examen-visual-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/images/Home/servicio-examen.jpg" 
                      alt="Examen visual computarizado" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Refracción $15</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Triaje inicial</span>
                    <h3 className="ev-eco-card__title">Examen Computarizado</h3>
                    <p className="ev-eco-card__text">
                      Refracción digital para descartar problemas puramente ópticos.
                    </p>
                    <span className="ev-eco-card__action">Ver examen visual →</span>
                  </div>
                </Link>

                {/* Card 3: Lentes de Contacto & Queratocono */}
                <Link href="/lentes-de-contacto-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/images/Home/servicio-lentes-zeiss.jpg" 
                      alt="Adaptación de lentes de contacto y esclerales" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Esclerales</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Adaptación sobre mapa 3D</span>
                    <h3 className="ev-eco-card__title">Lentes de Contacto</h3>
                    <p className="ev-eco-card__text">
                      Lentes esclerales calculados con datos del Pentacam HR.
                    </p>
                    <span className="ev-eco-card__action">Ver lentes de contacto →</span>
                  </div>
                </Link>

                {/* Card 4: Baja Visión & Ayudas Ópticas */}
                <Link href="/baja-vision-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img 
                      src="/images/Home/somos-1.jpg" 
                      alt="Baja visión y ayudas ópticas" 
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Rehabilitación</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Visión residual</span>
                    <h3 className="ev-eco-card__title">Baja Visión & Ayudas</h3>
                    <p className="ev-eco-card__text">
                      Lupas alemanas LED y telescopios según tu remanente visual.
                    </p>
                    <span className="ev-eco-card__action">Ver baja visión →</span>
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
                  Cuida tu visión con la certeza de un diagnóstico exacto
                </h2>
                <p className="ev-cta__desc">
                  Agenda tu estudio de Pentacam HR, Tomografía OCT o Campimetría en Óptica Loja. Atendemos derivaciones IESS, MSP y médicos privados de toda la región sur.
                </p>

                <div className="ev-cta__buttons">
                  <a
                    className="btn btn--primary btn--lg btn--full"
                    href={waLink("Hola Óptica Loja, deseo agendar un estudio diagnóstico tecnológico (Pentacam / OCT / Campimetría).")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Agendar Estudio por WhatsApp</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <a href="#showroom" className="btn btn--outline btn--full">
                    Explorar Equipos Disponibles
                  </a>
                </div>

                <div className="ev-cta__trust-note">
                  <span>✓ Entrega de informes técnicos y mapas en 24h</span>
                  <span>✓ Interconsulta inmediata con oftalmólogos propios</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
