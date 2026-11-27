"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { waLink } from "@/lib/site";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

/* ─── DATOS DURAVISION (extraídos para el modal) ─── */
const coatings = [
  {
    name: "ZEISS DuraVision Chrome UV",
    tier: "Standard",
    color: "#16a34a",
    reflex: "Reflejo residual verde claro",
    image: "/lunas-zeiss/zeiss-clearview.webp",
    features: ["Fácil cuidado diario", "Protección UV esencial"],
    extra: {
      subtitle: "Protección esencial con antirreflejo de entrada",
      description:
        "El ZEISS DuraVision Chrome UV es el nivel de entrada de la gama DuraVision, diseñado para quienes buscan una óptica clara con cuidado diario sencillo. Ofrece el antirreflejo estándar ZEISS con reflejo residual verde característico, integrado con protección UV total hasta 400 nm en ambas caras del lente.",
      idealFor:
        "Uso general diario, primeros lentes ZEISS, actividades de interior con exposición moderada a pantallas.",
      technology:
        "Capa antirreflejo multicapa ZEISS con tratamiento DuraVision hidrofóbico básico. Resistencia a rayas estándar para uso cotidiano.",
      compatibility: [
        "Lentes monofocales",
        "Lentes progresivos entrada",
        "Lentes de policarbonato",
        "Todos los índices de refracción ZEISS",
      ],
    },
  },
  {
    name: "ZEISS DuraVision Silver UV",
    tier: "Premium",
    color: "#0284c7",
    reflex: "Reflejo residual azul ártico",
    image: "/lunas-zeiss/zeiss-smartlife.webp",
    features: ["Visión más nítida y estética", "Fácil cuidado diario"],
    extra: {
      subtitle: "Nitidez mejorada con estética refinada",
      description:
        "El DuraVision Silver UV eleva la experiencia óptica con una capa antirreflejo Premium que reduce significativamente los reflejos molestos en interiores y exterior. Su reflejo residual azul ártico aporta una estética más sofisticada. Incluye propiedades hidrofóbicas mejoradas que facilitan la limpieza.",
      idealFor:
        "Profesionales en ambientes de oficina, usuarios frecuentes de pantallas, quienes valoran la estética de sus lentes.",
      technology:
        "Capa antirreflejo multicapa mejorada ZEISS con superficie DuraVision hidrofóbica de segunda generación. Mayor resistencia a rayas que Chrome UV.",
      compatibility: [
        "Lentes monofocales a medida",
        "Lentes progresivos SmartLife",
        "Índices 1.5, 1.6, 1.67",
        "Lentes fotocromáticos PhotoFusion X",
      ],
    },
  },
  {
    name: "ZEISS DuraVision BlueProtect UV",
    tier: "Top Premium",
    color: "#6d28d9",
    reflex: "Reflejo residual azul violeta",
    image: "/lunas-zeiss/zeiss-bluepro.webp",
    features: ["Reduce el estrés visual digital", "Resistencia superior a rayas"],
    extra: {
      subtitle: "Protección de luz azul-violeta para la era digital",
      description:
        "DuraVision BlueProtect UV está diseñado específicamente para contrarrestar el estrés visual ocasionado por dispositivos LED, pantallas de ordenador y teléfonos. Filtra selectivamente la longitud de onda azul-violeta (380–455 nm) potencialmente dañina, reduciendo la fatiga ocular en largas jornadas digitales.",
      idealFor:
        "Usuarios intensivos de pantallas (programadores, diseñadores, gamers), personas con síndrome de visión computarizada, trabajo nocturno con iluminación LED.",
      technology:
        "Filtro selectivo de luz azul-violeta integrado en la capa antirreflejo. Resistencia superior a rayas (Bayer ratio mejorado). Superficie repelente al agua y al polvo.",
      compatibility: [
        "Monofocales digitales",
        "Lentes progresivos SmartLife Individual",
        "Índices 1.5 a 1.74",
        "Compatible con BlueGuard en material",
      ],
    },
  },
  {
    name: "ZEISS DuraVision DriveSafe UV",
    tier: "Top Premium",
    color: "#7e22ce",
    reflex: "Reflejo residual violeta",
    image: "/lunas-zeiss/zeiss-photofusion-x.webp",
    features: ["Seguridad mientras conduces", "Resistencia superior y nitidez"],
    extra: {
      subtitle: "Optimizado para conducción segura de día y de noche",
      description:
        "DuraVision DriveSafe UV ha sido formulado para conductores habituales. Mejora la visión nocturna y en condiciones de lluvia, reduce el deslumbramiento de faros oncoming y semáforos LED, y mantiene una percepción de contraste mejorada en carretera.",
      idealFor:
        "Conductores frecuentes, personas que manejan de noche o en lluvia, profesionales del transporte, quienes tienen sensibilidad al deslumbramiento.",
      technology:
        "Capa antirreflejo optimizada para el espectro de luz de faros LED y xenón. Protección UV total. Superficie DuraVision hidrofóbica para lluvia y suciedad.",
      compatibility: [
        "Lentes ZEISS DriveSafe Lens",
        "Monofocales y progresivos",
        "Índices 1.5 a 1.74",
        "No recomendado para lentes fotocromáticos (usar PhotoFusion DriveSafe)",
      ],
    },
  },
  {
    name: "ZEISS DuraVision Platinum UV",
    tier: "Top Premium · BlueGuard™",
    color: "#1d4ed8",
    reflex: "Reflejo residual azul",
    image: "/lunas-zeiss/zeiss-blueguard.webp",
    features: ["Protección luz azul-violeta", "Resistencia superior y estética"],
    extra: {
      subtitle: "La combinación de BlueGuard™ y máxima resistencia",
      description:
        "DuraVision Platinum UV incorpora la tecnología BlueGuard™ de ZEISS, que integra la protección de luz azul directamente en el material del lente (no solo en el recubrimiento). Esto garantiza una protección duradera que no se degrada con el uso. Es el nivel más avanzado de protección digital con antirreflejo de alta resistencia.",
      idealFor:
        "Usuarios exigentes en entornos digitales intensivos, personas con historial de fatiga visual crónica, quienes buscan la máxima protección disponible en ZEISS.",
      technology:
        "BlueGuard™ Technology integrada en el material + capa DuraVision Platinum de máxima resistencia a rayas. Protección frente a virus y bacterias (opcional). Cobertura UV total con filtro azul-violeta dual.",
      compatibility: [
        "Lentes BlueGuard monofocales y progresivos",
        "Índices 1.5 y 1.6 BlueGuard",
        "ZEISS SmartLife Individual BlueGuard",
        "ZEISS Progressive Individual 3",
      ],
    },
  },
  {
    name: "ZEISS DuraVision Gold UV",
    tier: "Top Premium · CleanGuard™",
    color: "#d97706",
    reflex: "Reflejo residual dorado",
    image: "/lunas-zeiss/zeiss-duravision-gold.webp",
    features: ["Limpieza más fácil y rápida", "Visión nítida en baja luminosidad"],
    extra: {
      subtitle: "El pináculo de la tecnología antirreflejo ZEISS",
      description:
        "DuraVision Gold UV es el tratamiento más reciente y tecnológicamente avanzado de ZEISS. Integra la nueva CleanGuard™ Technology que permite una limpieza hasta 3 veces más rápida que los recubrimientos estándar, gracias a una superficie de ultra baja energía que repele grasas, huellas y polvo de forma excepcional.",
      idealFor:
        "Usuarios que exigen la mejor experiencia visual posible, monturas de alta gama y moda, quienes viven en entornos muy exigentes en limpieza y claridad.",
      technology:
        "CleanGuard™ Technology (superficie de ultra baja energía). Ratio Bayer 16 de resistencia a rayas (máxima categoría ZEISS). Antirreflejo optimizado para baja luminosidad. Reflejo dorado exclusivo de distinción.",
      compatibility: [
        "Todos los diseños ZEISS",
        "Todos los índices de refracción",
        "Compatible con lentes progresivos de alta gama",
        "ZEISS Individual 3 y SmartLife Individual",
      ],
    },
  },
];

export function LentesZeissView() {
  const [activeZeissTech, setActiveZeissTech] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [openModal, setOpenModal] = useState<number | null>(null);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState<string>("");

  const closeModal = useCallback(() => setOpenModal(null), []);

  useEffect(() => {
    if (openModal === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [openModal, closeModal]);

  const openLightbox = useCallback((src: string, alt: string) => {
    setLightboxSrc(src);
    setLightboxAlt(alt);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxSrc(null);
    setLightboxAlt("");
  }, []);

  useEffect(() => {
    if (!lightboxSrc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      if (!openModal) document.body.style.overflow = "";
    };
  }, [lightboxSrc, closeLightbox, openModal]);

  const zeissTreatments = [
    {
      name: "ZEISS DuraVision Gold UV",
      tagline: "El nuevo estándar en visión nítida",
      desc: "El tratamiento antirreflejo más reciente y resistente de ZEISS. Ofrece limpieza hasta 3 veces más rápida, propiedades repelentes al agua, capa antiestática contra el polvo y máxima resistencia a rayas (ratio Bayer 16).",
      features: ["Limpieza hasta 3x más rápida", "Máxima resistencia a rayas (Bayer 16)", "Protección UV total y estética transparente"],
      icon: "eye",
      image: "/lunas-zeiss/zeiss-duravision-gold.webp",
    },
    {
      name: "ZEISS BlueGuard",
      tagline: "Protección digital sin reflejos azules",
      desc: "Bloquea hasta el 40% de la luz azul potencialmente nociva (400–455 nm) directamente en el material del lente, reduciendo hasta un 50% los reflejos molestos en videollamadas y pantallas.",
      features: ["Hasta 50% menos reflejos azules", "Bloqueo UV 100% hasta 400 nm", "Comodidad visual todo el día"],
      icon: "monitor",
      image: "/lunas-zeiss/zeiss-blueguard.webp",
    },
    {
      name: "ZEISS PhotoFusion X",
      tagline: "Fotocromáticas de reacción ultra rápida",
      desc: "Disponibles en 7 colores. Se oscurecen rápidamente bajo el sol lojano y aclaran hasta 2.5 veces más rápido en interiores, con protección BlueGuard y UV 400 nm integrada.",
      features: ["Aclaran hasta 2.5x más rápido", "7 colores disponibles", "Protección UV 400 nm y luz azul"],
      icon: "sun",
      image: "/lunas-zeiss/zeiss-photofusion-x.webp",
    },
    {
      name: "ZEISS SmartLife Individual 3",
      tagline: "Personalización con 12.5 millones de datos",
      desc: "Diseñados con tecnología ZEISS Intelligence Augmented Design (IAD) para ofrecer campos de visión hasta un 29% más amplios y una adaptación natural entre visión de lejos, oficina y lectura.",
      features: ["Campos de visión hasta 29% más amplios", "79% mejor adaptación visual", "Disponible en Visión Sencilla, Digital y Progresivos"],
      icon: "glasses",
      image: "/lunas-zeiss/zeiss-smartlife.webp",
    },
  ];

  const specialtyServices = [
    {
      title: "Control de Miopía Infantil (ZEISS MyoCare)",
      badge: "Pediatría Óptica · C.A.R.E.®",
      desc: "Lentes con estructuras ópticas C.A.R.E.® diseñadas para ralentizar la progresión de la miopía en niños y adolescentes, manteniendo una visión nítida.",
      icon: "shield",
      image: "/lunas-zeiss/zeiss-myocare-ninos.webp",
      imageAlt: "Niños con lentes ZEISS MyoCare control de miopía",
    },
    {
      title: "Lentes Solares con Medida (ZEISS Sun Rx)",
      badge: "Protección Solar · 8+ Colores",
      desc: "Lunas solares graduadas con filtro UV 400 nm total, disponibles en tintes sólidos, degradados y polarizados para máxima comodidad al conducir o caminar.",
      icon: "sun",
      image: "/lunas-zeiss/zeiss-sun-rx-solar.webp",
      imageAlt: "Mujer con gafas de sol ZEISS Sun Rx protección UV",
    },
    {
      title: "Toma de Medidas & Asesoría Personalizada",
      badge: "ZEISS Vision Expert",
      desc: "Evaluamos tu receta, distancia pupilar y altura de montaje en nuestras sedes para solicitar tus lunas originales directamente a ZEISS.",
      icon: "cpu",
      image: "/lunas-zeiss/zeiss-asesoria-personalizada.webp",
      imageAlt: "Optometrista ZEISS Vision Expert asesoría personalizada en Óptica Loja",
    },
  ];

  const faqs = [
    {
      q: "¿Por qué elegir lentes ZEISS frente a genéricas?",
      a: "El tallado punto a punto FreeForm de ZEISS reduce aberraciones nocturnas y elimina el cansancio visual frente a pantallas.",
    },
    {
      q: "¿Cuánto cuestan las lunas ZEISS en Loja?",
      a: "Según la lista oficial ZEISS Ecuador (junio 2025), un lente terminado parte desde $43 por par, un monofocal a medida desde $93 y un progresivo desde $244. Te cotizamos por WhatsApp según tu receta exacta.",
    },
    {
      q: "¿Los valores referenciales incluyen la montura?",
      a: "No. Los valores referenciales de ZEISS corresponden al par de lunas. En Óptica Loja te armamos la cotización completa de lunas + armazón en un solo valor.",
    },
    {
      q: "¿Qué significa el índice de material 1.5, 1.6, 1.67 o 1.74?",
      a: "Es el índice de refracción del material: cuanto más alto, más fino y liviano resulta el lente para una misma receta. 1.5 es el estándar, 1.59 es policarbonato resistente al impacto, 1.6 equilibra grosor y precio, y 1.67 y 1.74 son para recetas altas.",
    },
    {
      q: "¿Puedo cambiar solo las lunas en mi propia montura?",
      a: "Sí. Evaluamos el estado de tu armazón actual y gestionamos el pedido de tus lunas ZEISS nuevas a la medida de tu montura.",
    },
  ];

  const currentTech = zeissTreatments[activeZeissTech];

  return (
    <div className="lz-page">
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: "Lunas ZEISS Oficiales", path: "/lentes-zeiss-loja" }])} />
      <JsonLd data={faqSchema(faqs)} />

      {/* ─── 1. HERO AL 70% DEL VIEWPORT: Precisión Alemana ZEISS ─── */}
      <section className="lz-hero" data-reveal="fade">
        <div className="wrap">
          <div className="lz-hero__grid">
            <div className="lz-hero__content">
              <div className="lz-hero__badges">
                <span className="badge-zeiss">
                  <span className="dot-pulse" /> Distribuidor Autorizado ZEISS Vision Expert
                </span>
                <span className="badge-badge">Óptica Alemana Original</span>
              </div>

              <h1 className="lz-hero__title">
                Lunas ZEISS <span className="text-cyan">Oficiales en Loja</span>
              </h1>

              <p className="lz-hero__lead">
                Nitidez, confort y descanso visual con tecnología alemana ZEISS original, adaptada a tu receta en Óptica Loja.
              </p>

              <div className="lz-hero__actions">
                <a
                  className="btn btn--primary lz-hero__btn"
                  href={waLink("Hola Óptica Loja, deseo cotizar mis Lunas ZEISS con mi receta visual.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Cotizar Lunas</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>

                <a href="#tecnologias" className="btn btn--outline">
                  <span>Explorar Tecnologías ↓</span>
                </a>
              </div>

              <div className="lz-hero__trust">
                <div className="lz-trust-item">
                  <strong>ZEISS Vision</strong>
                  <span>Tecnología alemana certificada</span>
                </div>
                <div className="lz-trust-divider" />
                <div className="lz-trust-item">
                  <strong>Garantía Oficial</strong>
                  <span>2 años en tratamientos ZEISS</span>
                </div>
                <div className="lz-trust-divider" />
                <div className="lz-trust-item">
                  <strong>Desde $43</strong>
                  <span>Lunas ZEISS terminadas por par</span>
                </div>
              </div>
            </div>

            <div className="lz-hero__media">
              <div className="lz-hero__card-image">
                <button
                  type="button"
                  className="lz-hero__img-btn"
                  onClick={() => openLightbox("/images/optica-6.jpg", "Óptica Loja — Nuestro local en Loja")}
                  aria-label="Ver imagen completa"
                >
                  <img
                    src="/images/optica-6.jpg"
                    alt="Óptica Loja — Nuestro local en Loja"
                    className="lz-hero__img"
                    loading="eager"
                    fetchPriority="high"
                  />
                  <span className="lz-lightbox-hint" aria-hidden="true">🔍 Ver imagen</span>
                </button>
                <div className="lz-hero__floating-card">
                  <div className="lz-floating-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  </div>
                  <div>
                    <strong>Óptica de Alta Definición</strong>
                    <p>Filtros antirreflejo y protección UV certificada</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. COMPONENTE EXCLUSIVO: COMPARADOR DE TECNOLOGÍAS ZEISS ─── */}
      <section className="lz-tech-section" data-reveal="up" id="tecnologias">
        <div className="wrap">
          <div className="lz-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> TECNOLOGÍA ALEMANA
            </span>
            <h2 className="section__title">Tratamientos y Diseños ZEISS</h2>
            <p className="section__desc">
              Selecciona el tratamiento ideal según tus horas de trabajo, uso de pantallas o conducción:
            </p>
          </div>

          <div className="lz-tech-showcase">
            {/* Selector de Chips de Tecnología */}
            <div className="lz-tech-nav" role="tablist">
              {zeissTreatments.map((tech, idx) => (
                <button
                  key={tech.name}
                  type="button"
                  role="tab"
                  aria-selected={activeZeissTech === idx}
                  className={`lz-tech-btn ${activeZeissTech === idx ? "is-active" : ""}`}
                  onClick={() => setActiveZeissTech(idx)}
                >
                  <span className="lz-tech-num">0{idx + 1}</span>
                  <div>
                    <strong>{tech.name}</strong>
                    <span>{tech.tagline}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Panel de Especificación Técnica */}
            <div className="lz-tech-panel">
              <div className="lz-panel-grid">
                <div className="lz-panel-info">
                  <span className="badge-zeiss">Tecnología Alemana de Precisión</span>
                  <h3 className="lz-panel-title">{currentTech.name}</h3>
                  <p className="lz-panel-lead">{currentTech.tagline}</p>
                  <p className="lz-panel-desc">{currentTech.desc}</p>

                  <div className="lz-panel-features">
                    <strong>Ventajas Clave de Adaptación:</strong>
                    <ul>
                      {currentTech.features.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="lz-panel-actions">
                    <a
                      href={waLink(`Hola Óptica Loja, deseo cotizar el tratamiento: ${currentTech.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <span>Cotizar {currentTech.name}</span>
                    </a>
                  </div>
                </div>

                <div className="lz-panel-media">
                  <div className="lz-media-box">
                    <img
                      src={currentTech.image}
                      alt={currentTech.name}
                      className="lz-media-img"
                    />
                    <div className="lz-media-caption">
                      <strong>ZEISS Vision Expert</strong>
                      <span>Garantía de adaptación en Óptica Loja</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Banda de Garantía Oficial ZEISS */}
            <div className="lz-warranty-strip">
              <div className="lz-warranty-item">
                <strong>2 años de garantía</strong>
                <span>En tratamientos DuraVision® Platinum y Gold UV</span>
              </div>
              <div className="lz-warranty-item">
                <strong>90 días de satisfacción</strong>
                <span>Garantía oficial de adaptación en cada par ZEISS</span>
              </div>
              <div className="lz-warranty-item">
                <strong>Seguro de reposición</strong>
                <span>Respaldo gratuito oficial ZEISS en Óptica Loja</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2.5 ESCALERA DE ANTIRREFLEJOS ZEISS DURAVISION (PÁG. 29) ─── */}
      <section className="lz-coatings-section" data-reveal="up">
        <div className="wrap">
          <div className="lz-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> GAMA OFICIAL DURAVISION®
            </span>
            <h2 className="section__title">Niveles de Antirreflejo ZEISS DuraVision</h2>
            <p className="section__desc">
              Desde protección esencial hasta máxima resistencia, conducción nocturna y tecnología BlueGuard™:
            </p>
          </div>

          <div className="lz-coatings-grid">
            {coatings.map((c, idx) => (
              <div key={c.name} className="lz-coating-card">
                {/* Imagen del coating */}
                <div className="lz-coating-img-wrap">
                  <img
                    src={c.image}
                    alt={`Lente ${c.name}`}
                    className="lz-coating-img"
                    loading="lazy"
                  />
                  <div
                    className="lz-coating-img-tint"
                    style={{ background: `${c.color}22` }}
                  />
                </div>

                <div className="lz-coating-top" style={{ borderTopColor: c.color }}>
                  <span
                    className="lz-coating-tier"
                    style={{ color: c.color, background: `${c.color}14` }}
                  >
                    {c.tier}
                  </span>
                  <h3>{c.name}</h3>
                  <p className="lz-coating-reflex">{c.reflex}</p>
                </div>

                <ul className="lz-coating-list">
                  {c.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>

                <div className="lz-coating-actions">
                  <a
                    href={waLink(`Hola Óptica Loja, deseo cotizar lunas con tratamiento ${c.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opti-btn opti-btn--verde"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style={{ flexShrink: 0 }}>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.969 0-3.81-.524-5.4-1.433l-.387-.229-4.012.987.987-3.996-.248-.402A9.942 9.942 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                    </svg>
                    <span>Cotizar</span>
                  </a>

                  <button
                    type="button"
                    className="lz-coating-info-btn"
                    style={{ borderColor: c.color, color: c.color }}
                    onClick={() => setOpenModal(idx)}
                    aria-label={`Ver más información sobre ${c.name}`}
                  >
                    Ver más info
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. SOLUCIONES ESPECIALES ZEISS ─── */}
      <section className="lz-specialty-section" data-reveal="up">
        <div className="wrap">
          <div className="lz-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> SOLUCIONES ZEISS
            </span>
            <h2 className="section__title">Lentes Especializados para Cada Necesidad</h2>
            <p className="section__desc">
              Opciones avanzadas fabricadas por ZEISS y adaptadas a tu receta en Óptica Loja:
            </p>
          </div>

          <div className="lz-specialty-scroll-wrap">
            <p className="lz-swipe-hint" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
              Desliza para ver más
            </p>
            <div className="lz-specialty-grid">
              {specialtyServices.map((s) => (
                <div key={s.title} className="lz-specialty-card">
                  {/* Imagen con lightbox */}
                  <button
                    type="button"
                    className="lz-specialty-img-btn"
                    onClick={() => openLightbox(s.image, s.imageAlt)}
                    aria-label={`Ver imagen de ${s.title}`}
                  >
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      className="lz-specialty-img"
                      loading="lazy"
                    />
                    <span className="lz-lightbox-hint" aria-hidden="true">🔍</span>
                  </button>
                  <div className="lz-specialty-body">
                    <span className="lz-card-badge">{s.badge}</span>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <div className="lz-card-footer">
                      <a
                        href={waLink(`Hola Óptica Loja, deseo información sobre: ${s.title}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opti-btn opti-btn--verde"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style={{ flexShrink: 0 }}>
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.969 0-3.81-.524-5.4-1.433l-.387-.229-4.012.987.987-3.996-.248-.402A9.942 9.942 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                        </svg>
                        <span>Consultar por WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. FAQ ACORDEÓN (1 VISIBLE POR DEFECTO + BOTÓN EXPANDIR) ─── */}
      <section className="lz-faq" data-reveal="up">
        <div className="wrap wrap--narrow">
          <div className="ev-section-header center">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> PREGUNTAS FRECUENTES
            </span>
            <h2 className="section__title">Dudas sobre Lunas ZEISS</h2>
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

      {/* ─── 5. HUB INTEGRADO A LA PAR: CIRCUITO DE LUNAS ZEISS Y SERVICIOS CONECTADOS ─── */}
      <section className="ev-hub-section" data-reveal="up">
        <div className="wrap">
          <div className="ev-hub-grid">
            {/* Columna Izquierda: Ecosistema Conectado */}
            <div className="ev-hub-col ev-hub-col--eco">
              <span className="eyebrow-accent">
                <span className="dot-pulse" /> ECOSISTEMA CLÍNICO INTEGRADO
              </span>
              <h2 className="ev-hub__title">
                Precisión óptica respaldada por diagnóstico y medicina
              </h2>
              <p className="ev-hub__desc">
                Asesoría óptica personalizada con refracción digital previa y garantía oficial ZEISS.
              </p>

              <div className="ecosystem-swipe-notice">
                <span>👉 Desliza para ver los servicios conectados →</span>
              </div>

              <div className="ev-ecosystem__grid">
                {/* Card 1: Examen Visual Computarizado */}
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
                    <span className="ev-eco-card__label">Refracción previa</span>
                    <h3 className="ev-eco-card__title">Examen Computarizado</h3>
                    <p className="ev-eco-card__text">
                      Centros ópticos exactos para solicitar tus lunas originales a ZEISS.
                    </p>
                    <span className="ev-eco-card__action">Ver examen visual →</span>
                  </div>
                </Link>

                {/* Card 2: Diagnóstico Tecnológico */}
                <Link href="/diagnostico-oftalmologico-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/Home/servicio-oftalmologico.jpg"
                      alt="Diagnóstico oftalmológico tecnológico"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Pentacam & OCT</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Salud corneal</span>
                    <h3 className="ev-eco-card__title">Diagnóstico Tecnológico</h3>
                    <p className="ev-eco-card__text">
                      Descarte de queratocono y salud macular con Pentacam.
                    </p>
                    <span className="ev-eco-card__action">Ver diagnóstico →</span>
                  </div>
                </Link>

                {/* Card 3: Terapia Visual */}
                <Link href="/terapia-visual-estrabismo-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/Home/servicio-terapia-visual.jpg"
                      alt="Terapia visual y prismas en Óptica Loja"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Prismas Médicos</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Visión binocular</span>
                    <h3 className="ev-eco-card__title">Terapia Visual</h3>
                    <p className="ev-eco-card__text">
                      Prismas terapéuticos tallados en lunas ZEISS.
                    </p>
                    <span className="ev-eco-card__action">Ver terapia visual →</span>
                  </div>
                </Link>

                {/* Card 4: Lentes de Contacto */}
                <Link href="/lentes-de-contacto-loja" className="ev-eco-card">
                  <div className="ev-eco-card__media">
                    <img
                      src="/images/somos-2.jpg"
                      alt="Adaptación de lentes de contacto"
                      className="ev-eco-card__img"
                      loading="lazy"
                    />
                    <span className="ev-eco-card__tag">Alternancia</span>
                  </div>
                  <div className="ev-eco-card__content">
                    <span className="ev-eco-card__label">Descanso corneal</span>
                    <h3 className="ev-eco-card__title">Lentes de Contacto</h3>
                    <p className="ev-eco-card__text">
                      Alternancia con monturas ZEISS BluePro en la noche.
                    </p>
                    <span className="ev-eco-card__action">Ver lentes de contacto →</span>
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
                  Tus ojos merecen la mejor óptica del mundo
                </h2>
                <p className="ev-cta__desc">
                  Envíanos tu receta visual por WhatsApp o visítanos en nuestras sedes en Loja. Te asesoramos con total transparencia para elegir las lunas ZEISS ideales para tu ritmo de vida.
                </p>

                <div className="ev-cta__buttons">
                  <a
                    className="btn btn--primary btn--lg btn--full"
                    href={waLink("Hola Óptica Loja, deseo cotizar mis Lunas ZEISS enviando mi receta.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Cotizar por WhatsApp</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <a href="#tecnologias" className="btn btn--outline btn--full">
                    Explorar Diseños y Tratamientos
                  </a>
                </div>

                <div className="ev-cta__trust-note">
                  <span>✓ Garantía de adaptación oficial ZEISS Vision Expert</span>
                  <span>✓ Lunas originales fabricadas por ZEISS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MODAL DURAVISION "VER MÁS INFO" ─── */}
      {openModal !== null && (
        <div
          className="lz-modal-overlay"
          onClick={closeModal}
          role="presentation"
        >
          <div
            className="lz-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={coatings[openModal].name}
          >
            {/* Cabecera del modal */}
            <div
              className="lz-modal-header"
              style={{ borderTopColor: coatings[openModal].color }}
            >
              <div className="lz-modal-header-top">
                <span
                  className="lz-modal-tier"
                  style={{
                    color: coatings[openModal].color,
                    background: `${coatings[openModal].color}18`,
                  }}
                >
                  {coatings[openModal].tier}
                </span>
                <button
                  type="button"
                  className="lz-modal-close"
                  onClick={closeModal}
                  aria-label="Cerrar"
                >
                  ✕
                </button>
              </div>
              <h3 className="lz-modal-title">{coatings[openModal].name}</h3>
              <p className="lz-modal-subtitle">{coatings[openModal].extra.subtitle}</p>
            </div>

            {/* Imagen del lente */}
            <div className="lz-modal-img-wrap">
              <img
                src={coatings[openModal].image}
                alt={coatings[openModal].name}
                className="lz-modal-img"
              />
              <div
                className="lz-modal-img-badge"
                style={{ background: coatings[openModal].color }}
              >
                {coatings[openModal].reflex}
              </div>
            </div>

            {/* Cuerpo del modal */}
            <div className="lz-modal-body">
              <p className="lz-modal-desc">{coatings[openModal].extra.description}</p>

              <div className="lz-modal-section">
                <strong>🎯 Ideal para</strong>
                <p>{coatings[openModal].extra.idealFor}</p>
              </div>

              <div className="lz-modal-section">
                <strong>⚙️ Tecnología</strong>
                <p>{coatings[openModal].extra.technology}</p>
              </div>

              <div className="lz-modal-section">
                <strong>✓ Compatibilidad de lentes</strong>
                <ul className="lz-modal-compat">
                  {coatings[openModal].extra.compatibility.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="lz-modal-features">
                <strong>Características incluidas:</strong>
                <div className="lz-modal-feat-tags">
                  {coatings[openModal].features.map((f) => (
                    <span
                      key={f}
                      className="lz-modal-feat-tag"
                      style={{
                        background: `${coatings[openModal].color}12`,
                        color: coatings[openModal].color,
                        borderColor: `${coatings[openModal].color}30`,
                      }}
                    >
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer del modal */}
            <div className="lz-modal-footer">
              <a
                href={waLink(`Hola Óptica Loja, deseo cotizar lunas con tratamiento ${coatings[openModal].name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="opti-btn opti-btn--verde"
                style={{ width: "100%", justifyContent: "center" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.535 5.874L.057 23.882a.5.5 0 0 0 .613.613l6.008-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.969 0-3.81-.524-5.4-1.433l-.387-.229-4.012.987.987-3.996-.248-.402A9.942 9.942 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                <span>Cotizar por WhatsApp</span>
              </a>
              <button
                type="button"
                className="lz-modal-dismiss"
                onClick={closeModal}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ─── LIGHTBOX ─── */}
      {lightboxSrc && (
        <div
          className="lz-lightbox-overlay"
          onClick={closeLightbox}
          role="presentation"
        >
          <button
            type="button"
            className="lz-lightbox-close"
            onClick={closeLightbox}
            aria-label="Cerrar imagen"
          >
            ✕
          </button>
          <img
            src={lightboxSrc}
            alt={lightboxAlt}
            className="lz-lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="lz-lightbox-caption">{lightboxAlt}</p>
        </div>
      )}
    </div>
  );
}
