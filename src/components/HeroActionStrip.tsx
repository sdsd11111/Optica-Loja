import { waLink } from "@/lib/site";

interface HeroActionStripProps {
  title?: string;
  subtitle?: string;
  ctaAppointmentLabel?: string;
  ctaAppointmentHref?: string;
  ctaCatalogLabel?: string;
  ctaCatalogHref?: string;
}

export function HeroActionStrip({
  title = "Óptica Loja",
  subtitle = "Lo mejor para tus ojos",
  ctaAppointmentLabel = "Agendar cita",
  ctaAppointmentHref,
  ctaCatalogLabel = "Ver catálogo",
  ctaCatalogHref = "#servicios",
}: HeroActionStripProps) {
  const appointmentTarget =
    ctaAppointmentHref || waLink("Hola Óptica Loja, quiero agendar mi cita.");

  return (
    <section className="has-strip-container" aria-label="Información principal y contacto">
      <div className="wrap">
        <div className="has-card-pill">
          {/* H1 Principal Grande y Corporativo */}
          <h1 className="has-card-pill__title">{title}</h1>

          {/* Fila: Eslogan / Slug y los 2 botones de acción */}
          <div className="has-card-pill__body">
            <p className="has-card-pill__desc">
              <span className="has-card-pill__tagline">{subtitle}</span>
            </p>

            <div className="has-card-pill__actions">
              {/* Botón 1: Agendar Cita */}
              <a
                href={appointmentTarget}
                className="btn has-card-pill__btn has-card-pill__btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{ctaAppointmentLabel}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>

              {/* Botón 2: Ver Catálogo (scroll abajo) */}
              <a
                href={ctaCatalogHref}
                className="btn has-card-pill__btn has-card-pill__btn--secondary"
              >
                <span>{ctaCatalogLabel}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroActionStrip;
