"use client";

import Image from "next/image";
import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { waLink } from "@/lib/site";

/* ─────────────────────────────────────────────────────────
   TIPOS
───────────────────────────────────────────────────────── */
interface HitoAcademico {
  ano: string;
  titulo: string;
  institucion: string;
  lugar?: string;
}

interface AreaEspecialidad {
  titulo: string;
  items: string[];
}

interface PublicacionCientifica {
  titulo: string;
}

interface CurriculumCompleto {
  perfil: string;
  formacion: HitoAcademico[];
  experiencia: string[];
  areas: AreaEspecialidad[];
  publicaciones?: PublicacionCientifica[];
  membresiasSociedades?: string[];
  idiomasCongresos?: string[];
  nota?: string;
}

interface Especialista {
  id: string;
  nombre: string;
  cargo: string;
  experiencia: string;
  /** Texto corto de experiencia para la tarjeta */
  expCorta: string;
  imagen: string;
  imagenFull: string;
  badge: string;
  /** Solo 2 credenciales únicas y verificables para la tarjeta */
  credenciales: string[];
  ctaText: string;
  ctaMsg: string;
  curriculum: CurriculumCompleto;
}

/* ─────────────────────────────────────────────────────────
   DATOS COMPLETOS
───────────────────────────────────────────────────────── */
const ESPECIALISTAS: Especialista[] = [
  /* ══════════════════════════════════════
     1. MGTR. FERNANDO LOMAS
  ══════════════════════════════════════ */
  {
    id: "fernando-lomas",
    nombre: "Mgtr. Fernando Lomas",
    cargo: "Optometrista Clínico · Magíster en Ciencias de la Visión",
    experiencia: "Más de 16 años",
    expCorta: "16+ años de ejercicio profesional",
    imagen: "/images/dr. fernando lomas.webp",
    imagenFull: "/images/dr. fernando lomas.webp",
    badge: "Optometría & Terapia Visual",
    credenciales: [
      "Magíster en Ciencias de la Visión — Univ. de La Salle, Colombia",
      "Certificación internacional en Prismas, Postura & Propiocepción (2026)",
    ],
    ctaText: "Agendar con Mgtr. Fernando Lomas",
    ctaMsg:
      "Hola Óptica Loja, deseo agendar una consulta de optometría o terapia visual con el Mgtr. Fernando Lomas.",
    curriculum: {
      perfil:
        "El Mgtr. Fernando Lomas es optometrista clínico con más de 16 años de experiencia en el campo de la salud visual. Su trayectoria profesional se ha orientado a la evaluación optométrica, la corrección de ametropías, la optometría pediátrica, la adaptación de lentes de contacto y el desarrollo de estrategias de terapia y entrenamiento visual.\n\nEs Magíster en Ciencias de la Visión por la Universidad de La Salle, con formación complementaria en instituciones de Ecuador, Colombia y Perú. Su preparación incluye estudios en contactología, optometría pediátrica, terapia visual, análisis de exámenes de apoyo diagnóstico ocular, gerencia de laboratorio óptico y visión deportiva.\n\nSu práctica profesional integra conocimientos clínicos, actualización académica y tecnología aplicada a la evaluación y corrección visual. Mantiene especial interés en el desarrollo visual infantil, el control de la miopía, las alteraciones de la visión binocular y la personalización de soluciones ópticas, con un enfoque centrado en las necesidades individuales de cada paciente.\n\nActualmente, desarrolla su actividad profesional en Óptica Loja, en la ciudad de Loja, Ecuador.",
      formacion: [
        {
          ano: "2010",
          titulo: "Optómetra",
          institucion: "Pontificia Universidad Católica del Ecuador (PUCE)",
          lugar: "Ecuador",
        },
        {
          ano: "2014",
          titulo: "Diplomado en Contactología",
          institucion: "Universidad de La Salle / UMET",
          lugar: "Quito, Ecuador",
        },
        {
          ano: "2017",
          titulo: "Diplomado en Optometría Pediátrica y Terapia Visual",
          institucion: "Eyebix / FEDOPTO / CSV",
          lugar: "Bogotá, Colombia",
        },
        {
          ano: "2018",
          titulo:
            "Diplomado en Sistemas Integrales de Corrección Visual en Optometría Pediátrica",
          institucion: "Universidad de La Salle",
          lugar: "Bogotá, Colombia",
        },
        {
          ano: "2021",
          titulo: "Magíster en Ciencias de la Visión",
          institucion: "Universidad de La Salle",
          lugar: "Bogotá, Colombia",
        },
        {
          ano: "2023",
          titulo:
            "Diplomado en Análisis e Interpretación de Exámenes de Apoyo Diagnóstico Ocular",
          institucion: "Universidad Santo Tomás",
          lugar: "Bucaramanga, Colombia",
        },
        {
          ano: "2023",
          titulo: "Diplomado en Gerencia de Laboratorio Óptico",
          institucion: "Academia Franja Visual / Universidad Santo Tomás",
          lugar: "Bogotá, Colombia",
        },
        {
          ano: "2023",
          titulo:
            "Formación internacional en Electrobiomagnetismo Pulsátil y Photon Ions aplicados a Terapia Visual",
          institucion: "Formación internacional",
          lugar: "Bogotá, Colombia",
        },
        {
          ano: "2024–2025",
          titulo: "Terapia Visual Integral y Visión Deportiva",
          institucion: "ESTEREOPTIK / COMOF",
          lugar: "Lima, Perú",
        },
        {
          ano: "2026",
          titulo:
            "Certificación en Prismas, Postura y Propiocepción — RVPE (Reprogramación Visual Postural y Emocional)",
          institucion: "Dra. Sandra Coral Maleyson",
          lugar: "Quito, Ecuador",
        },
      ],
      experiencia: [
        "Más de 16 años de experiencia en Óptica Loja — Loja, Ecuador.",
        "Evaluación optométrica y corrección de ametropías (miopía, hipermetropía, astigmatismo, presbicia).",
        "Adaptación de lentes de contacto blandos, gas permeables (RGP), esclerales y ortoqueratología.",
        "Atención visual pediátrica y control de miopía progresiva.",
        "Terapia y entrenamiento visual para ambliopía, estrabismo y disfunciones binoculares.",
        "Interpretación de OCT, topografía corneal, campimetría computarizada, biometría y retinografía.",
        "Integración postural con prismas y reprogramación visual (RVPE).",
        "Visión deportiva — entrenamiento del rendimiento visual en atletas.",
      ],
      areas: [
        {
          titulo: "Optometría Clínica & Diagnóstico",
          items: [
            "Evaluación refractiva y corrección de ametropías",
            "Evaluación funcional del sistema visual",
            "Personalización de soluciones ópticas con tecnología ZEISS",
            "Topografía corneal, OCT, campimetría y retinografía",
            "Biometría ocular",
          ],
        },
        {
          titulo: "Optometría Pediátrica & Control de Miopía",
          items: [
            "Evaluación del desarrollo visual infantil",
            "Detección y manejo optométrico de la ambliopía (ojo vago)",
            "Evaluación de estrabismo y alteraciones de la visión binocular",
            "Seguimiento y control de la miopía progresiva",
            "Adaptación de lentes para control de miopía (orto-k, lentes especializados)",
          ],
        },
        {
          titulo: "Contactología Avanzada & Córnea Irregular",
          items: [
            "Adaptación de lentes de contacto blandos",
            "Lentes esclerales para queratocono y córneas irregulares",
            "Lentes gas permeables (RGP)",
            "Ortoqueratología nocturna",
            "Evaluación y adaptación post-trasplante de córnea",
          ],
        },
        {
          titulo: "Terapia Visual, Postura & Propiocepción",
          items: [
            "Rehabilitación visual integral sensoriomotora",
            "Terapia para ambliopía y estrabismo",
            "Electrobiomagnetismo pulsátil y Photon Ions aplicados a terapia visual",
            "Prismas ópticos, postura visual y reprogramación visual postural y emocional (RVPE)",
            "Visión deportiva — rendimiento visual en atletas",
          ],
        },
      ],
    },
  },

  /* ══════════════════════════════════════
     2. DRA. ROSEMARY GUAMÁN
  ══════════════════════════════════════ */
  {
    id: "rosemary-guaman",
    nombre: "Dra. Rosemary Guamán",
    cargo: "Médico Oftalmóloga · Subespecialista en Glaucoma",
    experiencia: "Más de 25 años",
    expCorta: "25+ años · Referente provincial en glaucoma",
    imagen: "/images/dr. rosemary.webp",
    imagenFull: "/images/dr. rosemary.webp",
    badge: "Oftalmología & Glaucoma",
    credenciales: [
      "Subespecialista en Glaucoma — UFMG, Belo Horizonte, Brasil (2018–2020)",
      "7 publicaciones científicas · Docente universitaria UNL (2001–2015)",
    ],
    ctaText: "Agendar con Dra. Rosemary Guamán",
    ctaMsg:
      "Hola Óptica Loja, deseo agendar una consulta oftalmológica especializada en glaucoma con la Dra. Rosemary Guamán.",
    curriculum: {
      perfil:
        "La Dra. Rosemary Guamán es Médico Oftalmóloga desde 1996, con más de 25 años de ejercicio profesional en Loja, Ecuador. Es la máxima referente provincial en el diagnóstico precoz, seguimiento médico y manejo del glaucoma e hipertensión ocular.\n\nRealizó su subespecialidad en Glaucoma y Presión Intraocular en la Universidad Federal de Minas Gerais (UFMG) en Belo Horizonte, Brasil, con una formación de dos años de duración (marzo 2018 – febrero 2020).\n\nFue docente universitaria de Oftalmología en la Universidad Nacional de Loja entre 2001 y 2015, período en que formó a varias generaciones de médicos. Ejerció como Médica Tratante en el Hospital Provincial Isidro Ayora de Loja desde noviembre de 1996 hasta abril de 2017.\n\nCuenta con 7 publicaciones científicas en revistas médicas nacionales y es coautora de un libro de texto de emergencias clínicas. Ha sido expositora en Congresos Panamericanos, Ecuatorianos e Internacionales de Oftalmología. Habla español, inglés, francés y portugués.",
      formacion: [
        {
          ano: "1981",
          titulo: "Doctora en Medicina y Cirugía",
          institucion: "Universidad Central del Ecuador (UCE)",
          lugar: "Ecuador",
        },
        {
          ano: "1995",
          titulo: "Especialista en Oftalmología",
          institucion:
            "Universidad Central del Ecuador (UCE) — Tesis: Edema Macular Cistoide",
          lugar: "Ecuador",
        },
        {
          ano: "1996",
          titulo: "Beca — Posgrado en Oftalmología (inicio carrera profesional)",
          institucion: "Universidad Central del Ecuador",
          lugar: "Ecuador",
        },
        {
          ano: "1996",
          titulo: "Curso Básico de Oftalmología",
          institucion: "Formación Internacional",
          lugar: "Puerto Rico",
        },
        {
          ano: "2006",
          titulo: "Máster en Salud Pública",
          institucion: "Universidad Nacional de Loja (UNL)",
          lugar: "Loja, Ecuador",
        },
        {
          ano: "2018–2020",
          titulo: "Subespecialidad en Glaucoma y Presión Intraocular",
          institucion:
            "Universidad Federal de Minas Gerais (UFMG) — Belo Horizonte",
          lugar: "Brasil",
        },
      ],
      experiencia: [
        "Médico Oftalmóloga — Óptica Loja, Loja, Ecuador (desde 1996, más de 25 años).",
        "Médica Tratante — Hospital Provincial Isidro Ayora de Loja (noviembre 1996 – abril 2017).",
        "Docente Universitaria de Oftalmología — Universidad Nacional de Loja, UNL (2001–2015, múltiples contratos).",
        "Diagnóstico precoz, seguimiento médico y manejo de glaucoma e hipertensión ocular.",
        "Interpretación experta de OCT de nervio óptico y campimetría computarizada.",
        "Biomicroscopía en lámpara de hendidura, gonioscopía y descarte de patologías oculares graves.",
        "Control de presión intraocular (curva tensional) y seguimiento de nervio óptico.",
        "Atención a pacientes con diabetes, hipertensión y antecedentes familiares de glaucoma.",
        "Manejo de patologías crónicas del segmento anterior y catarata.",
      ],
      areas: [
        {
          titulo: "Glaucoma & Hipertensión Ocular",
          items: [
            "Diagnóstico y detección precoz antes de la pérdida de campo visual",
            "Curva de presión intraocular (tonometría de precisión)",
            "Seguimiento y control del nervio óptico con OCT",
            "Manejo médico del glaucoma e hipertensión ocular",
            "Gonioscopía para evaluación del ángulo camerular",
          ],
        },
        {
          titulo: "Diagnóstico Clínico Avanzado",
          items: [
            "Biomicroscopía en lámpara de hendidura",
            "Campimetría computarizada y perimetría",
            "OCT de nervio óptico y fibras de la retina",
            "Descarte oportuno de patologías oculares graves",
            "Evaluación de segmento anterior y posterior",
          ],
        },
        {
          titulo: "Seguimiento Ocular Médico",
          items: [
            "Controles periódicos a pacientes diabéticos e hipertensos",
            "Retinopatía diabética y patologías vasculares retinianas",
            "Seguimiento de pacientes con antecedentes familiares de glaucoma",
            "Patologías crónicas del segmento anterior y catarata",
            "Urgencias oftalmológicas médicas",
          ],
        },
      ],
      publicaciones: [
        {
          titulo:
            "7 publicaciones científicas en revistas médicas nacionales del Ecuador",
        },
        {
          titulo:
            "Coautora de libro de texto de emergencias clínicas (medicina de urgencias)",
        },
      ],
      membresiasSociedades: [
        "Sociedad de Oftalmólogos — Núcleo del Azuay",
        "Asociación Panamericana de Oftalmología",
        "Expositora en Congresos Panamericanos de Oftalmología",
        "Expositora en Congresos Ecuatorianos e Internacionales de Oftalmología",
      ],
      idiomasCongresos: ["Español", "Inglés", "Francés", "Portugués"],
    },
  },

  /* ══════════════════════════════════════
     3. DR. VÍCTOR LOMAS
  ══════════════════════════════════════ */
  {
    id: "victor-lomas",
    nombre: "Dr. Víctor Lomas",
    cargo: "Médico Oftalmólogo · Cirujano de Retina, Vítreo y Catarata",
    experiencia: "Cirugía ocular de alta complejidad",
    expCorta: "Subespecialista en Retina & Vítreo",
    imagen: "/images/dr. victor lomas.webp",
    imagenFull: "/images/dr. victor lomas.webp",
    badge: "Cirugía & Retina",
    credenciales: [
      "Subespecialista en Cirugía de Retina & Vítreo (Vitrectomía)",
      "Centro Quirúrgico Lomas Visión — Loja, Ecuador",
    ],
    ctaText: "Agendar con Dr. Víctor Lomas",
    ctaMsg:
      "Hola Óptica Loja, deseo agendar una consulta oftalmológica o evaluación quirúrgica con el Dr. Víctor Lomas.",
    curriculum: {
      perfil:
        "El Dr. Víctor Lomas es Médico Oftalmólogo subespecialista en cirugía vitreorretiniana. Brinda atención quirúrgica de alta complejidad para desprendimiento de retina, retinopatía diabética proliferativa, agujeros maculares y cirugía de catarata con implante de lente intraocular en Loja, Ecuador.\n\nOpera en el Centro Quirúrgico Lomas Visión con tecnología de vitrectomía microincisional de última generación.\n\nEl currículum académico completo del Dr. Víctor Lomas se encuentra en proceso de actualización y será publicado próximamente.",
      formacion: [
        {
          ano: "Especialidad",
          titulo: "Médico Oftalmólogo Cirujano",
          institucion: "Formación médico-quirúrgica de posgrado",
        },
        {
          ano: "Subespecialidad",
          titulo: "Cirugía Vitreorretiniana & Catarata",
          institucion: "Centros quirúrgicos de tercer nivel",
        },
      ],
      experiencia: [
        "Cirugía de Retina y Vítreo — vitrectomía microincisional para desprendimientos de retina.",
        "Manejo quirúrgico de hemorragias vítreas y tracciones maculares.",
        "Retinopatía diabética proliferativa y agujeros maculares.",
        "Cirugía moderna de catarata por facoemulsificación con lentes intraoculares de alta definición.",
        "YAG Láser para opacidad capsular post-catarata y fotocoagulación retiniana.",
        "Atención en Centro Quirúrgico Lomas Visión, Loja, Ecuador.",
      ],
      areas: [
        {
          titulo: "Cirugía de Retina & Vítreo",
          items: [
            "Vitrectomía microincisional para desprendimientos de retina",
            "Hemorragias vítreas y tracciones maculares",
            "Retinopatía diabética proliferativa",
            "Agujeros maculares",
          ],
        },
        {
          titulo: "Cirugía Moderna de Catarata",
          items: [
            "Extracción por facoemulsificación de última generación",
            "Cálculo biométrico preciso de lentes intraoculares",
            "Lentes intraoculares de alta definición (monofocales, tóricos, multifocales)",
            "YAG Láser para opacidad capsular post-catarata",
          ],
        },
        {
          titulo: "Láser & Urgencias Quirúrgicas",
          items: [
            "Fotocoagulación retiniana con láser",
            "Trauma ocular urgente",
            "Urgencias quirúrgicas oculares de alta complejidad",
          ],
        },
      ],
      nota: "El currículum académico completo del Dr. Víctor Lomas se encuentra en proceso de actualización y será publicado próximamente.",
    },
  },
];

/* ─────────────────────────────────────────────────────────
   LIGHTBOX — foto ampliada al hacer clic en la imagen
───────────────────────────────────────────────────────── */
function Lightbox({
  especialista,
  onClose,
  triggerRef,
}: {
  especialista: Especialista;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();

    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflowY = "scroll";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflowY = "";
      window.scrollTo(0, scrollY);
      triggerRef.current?.focus();
    };
  }, [onClose, triggerRef]);

  return createPortal(
    <div
      className="lbx-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto de ${especialista.nombre}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="lbx-close"
        onClick={onClose}
        aria-label="Cerrar foto"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <figure className="lbx-figure">
        <div className="lbx-img-wrap">
          <Image
            src={especialista.imagenFull}
            alt={`${especialista.nombre} — ${especialista.cargo}`}
            width={600}
            height={700}
            className="lbx-img"
            priority
          />
        </div>
        <figcaption className="lbx-caption">
          <strong>{especialista.nombre}</strong>
          <span>{especialista.cargo}</span>
        </figcaption>
      </figure>
    </div>,
    document.body
  );
}

/* ─────────────────────────────────────────────────────────
   MODAL CURRÍCULUM COMPLETO
───────────────────────────────────────────────────────── */
function CurriculumModal({
  especialista,
  onClose,
  triggerRef,
}: {
  especialista: Especialista;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();

    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflowY = "scroll";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;
        const focusable = Array.from(
          panel.querySelectorAll<HTMLElement>(
            "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
          )
        ).filter((el) => !el.hasAttribute("disabled"));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflowY = "";
      window.scrollTo(0, scrollY);
      triggerRef.current?.focus();
    };
  }, [onClose, triggerRef]);

  const cv = especialista.curriculum;

  return createPortal(
    <div
      className="eqm-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`eqm-title-${especialista.id}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="eqm-panel" ref={panelRef}>
        {/* ── HEADER ── */}
        <div className="eqm-header">
          <div className="eqm-header-photo">
            <Image
              src={especialista.imagen}
              alt={especialista.nombre}
              width={80}
              height={80}
              className="eqm-header-img"
            />
          </div>
          <div className="eqm-header-meta">
            <span className="eqm-badge">{especialista.badge}</span>
            <h2 id={`eqm-title-${especialista.id}`} className="eqm-title">
              {especialista.nombre}
            </h2>
            <p className="eqm-cargo">{especialista.cargo}</p>
            <p className="eqm-exp">
              <span className="eqm-star">★</span> {especialista.expCorta}
            </p>
          </div>
          <button
            type="button"
            className="eqm-close"
            ref={closeRef}
            onClick={onClose}
            aria-label="Cerrar currículum"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ── BODY ── */}
        <div className="eqm-body">
          {/* Perfil profesional */}
          <section className="eqm-section">
            <h3 className="eqm-section-title">
              <span className="eqm-icon">◈</span> Perfil Profesional
            </h3>
            {cv.perfil.split("\n\n").map((p, i) => (
              <p key={i} className="eqm-bio-p">
                {p}
              </p>
            ))}
          </section>

          {/* Nota pendiente (Víctor) */}
          {cv.nota && (
            <div className="eqm-nota">
              <span className="eqm-nota-icon">🕐</span>
              <span>{cv.nota}</span>
            </div>
          )}

          {/* Formación académica */}
          <section className="eqm-section">
            <h3 className="eqm-section-title">
              <span className="eqm-icon">◈</span> Formación Académica &amp;
              Certificaciones
            </h3>
            <div className="eqm-timeline">
              {cv.formacion.map((h, i) => (
                <div key={i} className="eqm-timeline-node">
                  <div className="eqm-timeline-left">
                    <span className="eqm-timeline-year">{h.ano}</span>
                    <div className="eqm-timeline-line" aria-hidden="true" />
                  </div>
                  <div className="eqm-timeline-content">
                    <strong>{h.titulo}</strong>
                    <span>{h.institucion}</span>
                    {h.lugar && (
                      <span className="eqm-timeline-lugar">
                        📍 {h.lugar}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experiencia profesional */}
          <section className="eqm-section">
            <h3 className="eqm-section-title">
              <span className="eqm-icon">◈</span> Experiencia Profesional
            </h3>
            <ul className="eqm-exp-list">
              {cv.experiencia.map((item, i) => (
                <li key={i} className="eqm-exp-item">
                  <span className="eqm-check">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Áreas de especialidad */}
          <section className="eqm-section">
            <h3 className="eqm-section-title">
              <span className="eqm-icon">◈</span> Áreas de Especialidad
            </h3>
            <div className="eqm-areas-grid">
              {cv.areas.map((area, i) => (
                <div key={i} className="eqm-area-card">
                  <h4 className="eqm-area-title">{area.titulo}</h4>
                  <ul className="eqm-area-list">
                    {area.items.map((item, j) => (
                      <li key={j}>
                        <span className="eqm-dot">·</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Publicaciones (Rosemary) */}
          {cv.publicaciones && cv.publicaciones.length > 0 && (
            <section className="eqm-section">
              <h3 className="eqm-section-title">
                <span className="eqm-icon">◈</span> Producción Científica
              </h3>
              <ul className="eqm-exp-list">
                {cv.publicaciones.map((p, i) => (
                  <li key={i} className="eqm-exp-item">
                    <span className="eqm-check">✔</span>
                    <span>{p.titulo}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Membresías y congresos (Rosemary) */}
          {cv.membresiasSociedades && cv.membresiasSociedades.length > 0 && (
            <section className="eqm-section">
              <h3 className="eqm-section-title">
                <span className="eqm-icon">◈</span> Membresías &amp; Congresos
              </h3>
              <ul className="eqm-exp-list">
                {cv.membresiasSociedades.map((m, i) => (
                  <li key={i} className="eqm-exp-item">
                    <span className="eqm-check">✔</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Idiomas (Rosemary) */}
          {cv.idiomasCongresos && cv.idiomasCongresos.length > 0 && (
            <section className="eqm-section eqm-section--last">
              <h3 className="eqm-section-title">
                <span className="eqm-icon">◈</span> Idiomas
              </h3>
              <div className="eqm-idiomas">
                {cv.idiomasCongresos.map((idioma, i) => (
                  <span key={i} className="eqm-idioma-pill">
                    {idioma}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* ── FOOTER CTA ── */}
        <div className="eqm-footer">
          <a
            className="eqm-cta-btn"
            href={waLink(especialista.ctaMsg)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.116 1.528 5.845L0 24l6.335-1.652A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.015-1.374l-.36-.214-3.727.977.994-3.634-.235-.374A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z" />
            </svg>
            {especialista.ctaText}
          </a>
          <button type="button" className="eqm-close-btn" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ─────────────────────────────────────────────────────────
   COMPONENTE PRINCIPAL
───────────────────────────────────────────────────────── */
export function EquipoHomeSection() {
  const [modalId, setModalId] = useState<string | null>(null);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  /* Refs para retornar el foco correctamente */
  const modalTriggerRefs = useRef<Map<string, React.RefObject<HTMLButtonElement | null>>>(new Map());
  const lbxTriggerRefs = useRef<Map<string, React.RefObject<HTMLButtonElement | null>>>(new Map());

  ESPECIALISTAS.forEach((e) => {
    if (!modalTriggerRefs.current.has(e.id))
      modalTriggerRefs.current.set(e.id, { current: null });
    if (!lbxTriggerRefs.current.has(e.id))
      lbxTriggerRefs.current.set(e.id, { current: null });
  });

  useEffect(() => setMounted(true), []);

  const openModal = useCallback((id: string) => setModalId(id), []);
  const closeModal = useCallback(() => setModalId(null), []);
  const openLightbox = useCallback((id: string) => setLightboxId(id), []);
  const closeLightbox = useCallback(() => setLightboxId(null), []);

  const modalEsp = modalId
    ? ESPECIALISTAS.find((e) => e.id === modalId) ?? null
    : null;
  const lbxEsp = lightboxId
    ? ESPECIALISTAS.find((e) => e.id === lightboxId) ?? null
    : null;

  return (
    <>
      <section
        className="section equipo-section"
        id="equipo-medico"
        aria-labelledby="equipo-heading"
      >
        <div className="wrap">
          {/* Encabezado */}
          <div className="section-head center" data-reveal="up">
            <span className="eyebrow-accent">
              <span className="dot-pulse" /> EQUIPO MÉDICO &amp; OPTOMÉTRICO
            </span>
            <h2 id="equipo-heading" className="section__title">
              Nuestros Especialistas
            </h2>
            <p
              className="section__lead"
              style={{ maxWidth: "620px", marginInline: "auto" }}
            >
              Evaluación clínica especializada, posgrados universitarios y tecnología diagnóstica de alta precisión en Loja.
            </p>
          </div>

          {/* Grid de 3 tarjetas compactas */}
          <div className="equipo-cards-grid" data-reveal="up">
            {ESPECIALISTAS.map((esp) => {
              const modalRef = modalTriggerRefs.current.get(esp.id)!;
              const lbxRef = lbxTriggerRefs.current.get(esp.id)!;
              return (
                <article key={esp.id} className="equipo-card">
                  {/* ── Foto con lightbox ── */}
                  <div className="equipo-card__photo-wrap">
                    <button
                      type="button"
                      className="equipo-card__photo-btn"
                      ref={(el) => { lbxRef.current = el; }}
                      onClick={() => openLightbox(esp.id)}
                      aria-label={`Ver foto ampliada de ${esp.nombre}`}
                      aria-haspopup="dialog"
                    >
                      <Image
                        src={esp.imagen}
                        alt={`${esp.nombre}, ${esp.cargo}`}
                        width={360}
                        height={320}
                        className="equipo-card__photo"
                        fetchPriority="low"
                      />
                      <span className="equipo-card__zoom-hint" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          <line x1="11" y1="8" x2="11" y2="14" />
                          <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                      </span>
                    </button>
                  </div>

                  {/* ── Info ── */}
                  <div className="equipo-card__body">
                    <span className="equipo-card__badge">{esp.badge}</span>
                    <h3 className="equipo-card__name">{esp.nombre}</h3>
                    <p className="equipo-card__cargo">{esp.cargo}</p>
                    <p className="equipo-card__exp">
                      <span className="equipo-card__star">★</span>{" "}
                      {esp.expCorta}
                    </p>

                    {/* Solo 2 credenciales únicas */}
                    <ul className="equipo-card__puntos">
                      {esp.credenciales.map((c, i) => (
                        <li key={i}>
                          <span className="equipo-card__check">✔</span> {c}
                        </li>
                      ))}
                    </ul>

                    {/* Acciones */}
                    <div className="equipo-card__actions">
                      <button
                        type="button"
                        ref={(el) => { modalRef.current = el; }}
                        className="equipo-card__curriculum-btn"
                        onClick={() => openModal(esp.id)}
                        aria-haspopup="dialog"
                      >
                        Ver currículum completo
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                      <a
                        className="equipo-card__wa-btn"
                        href={waLink(esp.ctaMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Agendar por WhatsApp con ${esp.nombre}`}
                      >
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.555 4.116 1.528 5.845L0 24l6.335-1.652A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.015-1.374l-.36-.214-3.727.977.994-3.634-.235-.374A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z" />
                        </svg>
                        Agendar
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portals — solo cuando están montados */}
      {mounted && lbxEsp && (
        <Lightbox
          especialista={lbxEsp}
          onClose={closeLightbox}
          triggerRef={lbxTriggerRefs.current.get(lbxEsp.id)!}
        />
      )}
      {mounted && modalEsp && (
        <CurriculumModal
          especialista={modalEsp}
          onClose={closeModal}
          triggerRef={modalTriggerRefs.current.get(modalEsp.id)!}
        />
      )}
    </>
  );
}
