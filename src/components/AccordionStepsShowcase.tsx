"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";

export type StepItem = {
  title: string;
  text: string;
  image?: string;
  focal?: string;
  focalMobile?: string;
};

const DEFAULT_STEP_IMAGES = [
  { image: "/images/Home/somos-2.jpg", focal: "center 30%", focalMobile: "center 20%" },
  { image: "/images/Home/somos-3.jpg", focal: "center 25%", focalMobile: "center 20%" },
  { image: "/images/Home/servicio-lentes-zeiss.jpg", focal: "center 35%", focalMobile: "center 25%" },
  { image: "/images/Home/somos-4.jpg", focal: "center 20%", focalMobile: "center 15%" },
  { image: "/images/Home/somos-1.jpg", focal: "center 30%", focalMobile: "center 22%" },
];

interface AccordionStepsProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  steps: StepItem[];
  serviceName: string;
}

export function AccordionStepsShowcase({
  title,
  subtitle = "Pasa el cursor o toca cada etapa para descubrir cómo cuidamos cada detalle de tu atención.",
  eyebrow = "PROCESO GUIADO",
  steps,
  serviceName,
}: AccordionStepsProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="sp-steps" aria-label={title}>
      <div className="wrap">
        <div className="sp-steps__header center">
          <span className="eyebrow-accent">
            <span className="dot-pulse" /> {eyebrow}
          </span>
          <h2 className="section__title">{title}</h2>
          {subtitle && <p className="sp-steps__lead">{subtitle}</p>}
        </div>

        {/* Acordeón de paneles expandibles con fotos reales */}
        <div className="sp-steps-accordion">
          {steps.map((s, idx) => {
            const isActive = activeStep === idx;
            const defaultImg = DEFAULT_STEP_IMAGES[idx % DEFAULT_STEP_IMAGES.length];
            const imgPath = s.image || defaultImg.image;
            const focalPos = s.focal || defaultImg.focal;
            const focalMob = s.focalMobile || defaultImg.focalMobile;
            const numStr = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={s.title}
                className={`sp-steps-panel ${isActive ? "is-expanded" : ""}`}
                style={{
                  backgroundImage: `url(${imgPath})`,
                  "--step-focal": focalPos,
                  "--step-focal-mobile": focalMob,
                } as React.CSSProperties}
                onMouseEnter={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
              >
                {/* Overlay degradado */}
                <div className="sp-steps-panel__overlay" />

                {/* Vista Colapsada */}
                {!isActive && (
                  <div className="sp-steps-panel__collapsed-label">
                    <span className="sp-steps-panel__collapsed-num">{numStr}</span>
                    <span className="sp-steps-panel__collapsed-title">{s.title}</span>
                  </div>
                )}

                {/* Vista Expandida */}
                <div className="sp-steps-panel__content">
                  <div className="sp-steps-panel__badge">
                    <span className="dot-pulse" /> PASO {numStr} DE 0{steps.length}
                  </div>
                  <h3 className="sp-steps-panel__title">{s.title}</h3>
                  <p className="sp-steps-panel__text">{s.text}</p>
                  <div className="sp-steps-panel__footer">
                    <span className="sp-steps-panel__status">✓ Protocolo Óptica Loja</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="sp-steps__cta">
          <p>¿Tienes dudas antes de comenzar?</p>
          <a
            className="btn btn--primary"
            href={waLink(`Hola Óptica Loja, quiero información sobre el proceso de: ${serviceName}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Preguntarnos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
