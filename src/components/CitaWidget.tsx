"use client";

import { useState, useEffect, useRef } from "react";
import { site, waLink } from "@/lib/site";

const SUCURSALES = [
  {
    id: "matriz",
    label: "10 de Agosto",
    badge: "Matriz",
    address: "Bernardo Valdivieso y 10 de Agosto, Loja",
    gmaps: "https://maps.app.goo.gl/auvJga39Z6uuZjGU7",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.4!2d-79.2042!3d-3.9985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91cb3a5a8a3d1a4f%3A0x1!2sOptica+Loja+10+de+Agosto!5e0!3m2!1ses!2sec!4v1700000000000!5m2!1ses!2sec",
    mapsQuery: "Optica+Loja+Calle+10+de+Agosto+Loja+Ecuador",
    proximamente: false,
  },
  {
    id: "24mayo",
    label: "24 de Mayo",
    badge: "Sucursal",
    address: "José Antonio Eguiguren y 24 de Mayo (Esq.), Loja",
    gmaps: "https://maps.app.goo.gl/13qziwxprYgy7VVr5",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.5!2d-79.2010!3d-3.9960!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91cb3a5b1234abcd%3A0x2!2sOptica+Lomas+Vision+24+de+Mayo+Loja!5e0!3m2!1ses!2sec!4v1700000000001!5m2!1ses!2sec",
    mapsQuery: "Lomas+Vision+Jose+Antonio+Eguiguren+24+de+Mayo+Loja+Ecuador",
    proximamente: false,
  },
  {
    id: "centro",
    label: "Nueva Sede",
    badge: "Próx.",
    address: "Sector comercial del centro de Loja",
    gmaps: null,
    embedUrl: null,
    mapsQuery: null,
    proximamente: true,
  },
];

export function CitaWidget() {
  const [badgeVisible, setBadgeVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [tabActivo, setTabActivo] = useState("matriz");
  const [formData, setFormData] = useState({ nombre: "", telefono: "", servicio: "Examen visual completo" });
  const modalRef = useRef<HTMLDivElement>(null);

  // Comprobar al montar si ya fue cerrado en esta sesión
  useEffect(() => {
    if (sessionStorage.getItem("optica_cta_dismissed") === "true") {
      setDismissed(true);
      setBadgeVisible(false);
    }
  }, []);

  // Al llegar al 50% de scroll aparece el widget.
  // Antes cada evento de scroll leía sessionStorage y scrollHeight (forzando
  // layout). Ahora se agrupa en un rAF y la altura se recalcula cada 500 ms.
  useEffect(() => {
    if (dismissed) { setBadgeVisible(false); return; }

    let scrollRaf = 0;
    let lastMeasure = 0;
    let totalScrollable = 0;

    function handleScroll() {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const now = performance.now();
        if (now - lastMeasure > 500) {
          lastMeasure = now;
          totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
          try {
            if (sessionStorage.getItem("optica_cta_dismissed") === "true") {
              setBadgeVisible(false);
              setDismissed(true);
              return;
            }
          } catch {
            /* sessionStorage puede no estar disponible */
          }
        }
        if (totalScrollable <= 0) return;
        if (window.scrollY / totalScrollable >= 0.5) setBadgeVisible(true);
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
    };
  }, [dismissed]);

  function handleDismissBadge(e: React.MouseEvent | React.TouchEvent) {
    e.preventDefault(); e.stopPropagation();
    setBadgeVisible(false); setDismissed(true);
    try { sessionStorage.setItem("optica_cta_dismissed", "true"); } catch { /* noop */ }
  }

  function handleCloseModal() { setModalOpen(false); }

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") setModalOpen(false); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) handleCloseModal();
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const sucursal = SUCURSALES.find((s) => s.id === tabActivo)!;
    const msg = `Hola Óptica Loja, soy ${formData.nombre}. Quiero agendar una cita para: ${formData.servicio}. Sede de preferencia: ${sucursal.label}. Mi teléfono: ${formData.telefono}`;
    window.open(waLink(msg), "_blank");
    handleCloseModal();
  }

  const sucursalActiva = SUCURSALES.find((s) => s.id === tabActivo)!;

  return (
    <>
      {/* ── BOTÓN FLOTANTE ── */}
      {!dismissed && badgeVisible && (
        <div
          className="cita-floating-card cita-floating-card--visible"
          onClick={() => setModalOpen(true)}
          role="button"
          tabIndex={0}
          aria-label="Agendar cita y ver dónde estamos"
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setModalOpen(true); }}
        >
          <button
            className="cita-floating-card__close"
            onClick={handleDismissBadge}
            onTouchEnd={handleDismissBadge}
            aria-label="Cerrar aviso"
            title="Ocultar aviso"
            type="button"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="cita-floating-card__icon-wrap">
            <div className="cita-floating-card__pulse" />
            <span className="cita-floating-card__icon">📍</span>
          </div>

          <div className="cita-floating-card__content">
            <span className="cita-floating-card__title">Agenda tu Cita aquí</span>
            <span className="cita-floating-card__sub">¿Dónde estamos? &rarr;</span>
          </div>
        </div>
      )}

      {/* ── MODAL ── */}
      <div
        className={`cita-modal-overlay ${modalOpen ? "cita-modal-overlay--open" : ""}`}
        onClick={handleBackdropClick}
        aria-hidden={!modalOpen}
      >
        <div
          ref={modalRef}
          className="cita-modal-dialog cita-modal-dialog--wide"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cita-modal-title"
        >
          {/* X cerrar */}
          <button className="cita-modal-close" onClick={handleCloseModal} aria-label="Cerrar ventana" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Encabezado */}
          <div className="cita-modal-header">
            <div className="cita-modal-header__badge">
              <span className="live-dot" /> Abierto hoy hasta las 19:00
            </div>
            <h3 id="cita-modal-title" className="cita-modal-title">
              ¡Agenda tu cita o visítanos en Óptica Loja!
            </h3>
          </div>

          {/* TABS DE SUCURSALES */}
          <div className="cita-tabs-bar" role="tablist" aria-label="Sucursales">
            {SUCURSALES.map((s) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={tabActivo === s.id}
                className={`cita-tab-btn ${tabActivo === s.id ? "is-active" : ""} ${s.proximamente ? "is-soon" : ""}`}
                onClick={() => { if (!s.proximamente) setTabActivo(s.id); else setTabActivo(s.id); }}
              >
                <span className="cita-tab-badge">{s.badge}</span>
                <span className="cita-tab-label">{s.label}</span>
              </button>
            ))}
          </div>

          {/* Grid mapa + formulario */}
          <div className="cita-modal-grid">
            {/* Columna mapa */}
            <div className="cita-modal-map-col">
              {sucursalActiva.proximamente ? (
                <div className="cita-map-soon">
                  <span className="cita-map-soon__icon">🏗️</span>
                  <p className="cita-map-soon__title">Nueva sucursal en adecuación</p>
                  <p className="cita-map-soon__desc">Próximamente en el sector comercial del centro de Loja. ¡Muy pronto te atendemos aquí!</p>
                </div>
              ) : (
                <>
                  <div className="cita-modal-map-wrapper">
                    {modalOpen && (
                      <iframe
                        key={sucursalActiva.id}
                        src={`https://www.google.com/maps?q=${sucursalActiva.mapsQuery}&output=embed`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`Ubicación ${sucursalActiva.label}`}
                      />
                    )}
                  </div>
                  <div className="cita-modal-location-footer">
                    <span className="loc-icon">📍</span>
                    <div>
                      <span className="loc-label">{sucursalActiva.address}</span>
                      {sucursalActiva.gmaps && (
                        <a href={sucursalActiva.gmaps} target="_blank" rel="noopener noreferrer" className="loc-link">
                          Abrir en Google Maps &rarr;
                        </a>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Columna Formulario */}
            <div className="cita-modal-form-col">
              <form onSubmit={handleSubmit} className="cita-form">
                <div className="cita-form-group">
                  <label htmlFor="modal-cita-nombre">Nombre y Apellido</label>
                  <input
                    id="modal-cita-nombre"
                    type="text"
                    required
                    placeholder="Ej: Carlos Castillo"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  />
                </div>

                <div className="cita-form-group">
                  <label htmlFor="modal-cita-tel">Teléfono / WhatsApp</label>
                  <input
                    id="modal-cita-tel"
                    type="tel"
                    required
                    placeholder="Ej: 099 123 4567"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  />
                </div>

                <div className="cita-form-group">
                  <label htmlFor="modal-cita-servicio">Servicio de interés</label>
                  <select
                    id="modal-cita-servicio"
                    value={formData.servicio}
                    onChange={(e) => setFormData({ ...formData, servicio: e.target.value })}
                  >
                    <option>Examen visual completo</option>
                    <option>Lentes ZEISS y monturas</option>
                    <option>Lentes de contacto</option>
                    <option>Terapia visual / Estrabismo</option>
                    <option>Consulta oftalmológica</option>
                    <option>Urgencia ocular</option>
                  </select>
                </div>

                <button type="submit" className="cita-modal-submit-btn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                    <path d="M8 12h.01M12 12h.01M16 12h.01" strokeWidth="3" />
                  </svg>
                  {sucursalActiva.proximamente
                    ? "Consultar por WhatsApp"
                    : "Confirmar cita por WhatsApp"}
                </button>

                <p className="cita-form-hint">
                  {sucursalActiva.proximamente
                    ? "Esta sede abre próximamente. Te informamos cuando esté lista."
                    : "Atención directa con el Opt. Fernando Lomas o su equipo."}
                </p>
              </form>

              <div className="cita-modal-direct-call">
                <span>¿Prefieres llamada tradicional?</span>
                <a href={site.phoneHref} className="call-btn">
                  📞 {site.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
