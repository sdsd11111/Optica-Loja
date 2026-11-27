"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";

export type BentoOption = {
  id?: string;
  title: string;
  text: string;
  tag?: string;
  image?: string;
  badge?: string;
};

interface InteractiveBentoProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  options: BentoOption[];
  defaultImage?: string;
  serviceName: string;
}

export function InteractiveBentoShowcase({
  title,
  subtitle,
  eyebrow = "DETALLE DEL SERVICIO",
  options,
  defaultImage = "/images/Home/servicio-terapia-visual.jpg",
  serviceName,
}: InteractiveBentoProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeBlock = options[activeIdx] ?? options[0];
  const currentImage = activeBlock.image || defaultImage;

  return (
    <section className="sp-blocks" aria-label={title}>
      <div className="wrap">
        <div className="sp-blocks__header center">
          <span className="eyebrow-accent">
            <span className="dot-pulse" /> {eyebrow}
          </span>
          <h2 className="section__title">{title}</h2>
          {subtitle && <p className="sp-blocks__lead">{subtitle}</p>}
        </div>

        {/* Layout Interactivo: Selector lateral izquierdo + Tarjeta destacada central */}
        <div className="sp-interactive-bento">
          {/* Navegación por Chips / Pestañas verticales */}
          <div className="sp-bento__nav" role="tablist" aria-label="Opciones de servicio">
            {options.map((b, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={b.title}
                  role="tab"
                  aria-selected={isActive}
                  className={`sp-bento__nav-item ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="sp-bento__nav-num">0{idx + 1}</span>
                  <div className="sp-bento__nav-info">
                    <span className="sp-bento__nav-title">{b.title}</span>
                    <span className="sp-bento__nav-hint">
                      {isActive ? "Viendo detalles ➔" : "Explorar"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Panel de Visualización con Foto Real y Especificaciones */}
          <div className="sp-bento__detail-panel" role="tabpanel">
            <div
              className="sp-bento__img-cover"
              style={{ backgroundImage: `url(${currentImage})` }}
              aria-hidden="true"
            >
              <div className="sp-bento__img-badge">
                <span className="dot-pulse" /> Opción 0{activeIdx + 1} de 0{options.length}
              </div>
            </div>

            <div className="sp-bento__detail-content">
              <span className="sp-bento__tag">{activeBlock.tag || "Especialidad Óptica Loja"}</span>
              <h3 className="sp-bento__title">{activeBlock.title}</h3>
              <p className="sp-bento__text">{activeBlock.text}</p>

              <div className="sp-bento__meta-grid">
                <div className="sp-bento__meta-item">
                  <span className="sp-bento__meta-icon">✓</span>
                  <div>
                    <strong>Garantía Óptica Loja</strong>
                    <p>Adaptación precisa y calibración clínica</p>
                  </div>
                </div>
                <div className="sp-bento__meta-item">
                  <span className="sp-bento__meta-icon">✓</span>
                  <div>
                    <strong>Atención Personalizada</strong>
                    <p>Evaluación con especialistas</p>
                  </div>
                </div>
              </div>

              <div className="sp-bento__actions">
                <a
                  href={waLink(`Hola Óptica Loja, deseo consultar sobre: ${activeBlock.title} (${serviceName}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <span>Consultar esta opción</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
