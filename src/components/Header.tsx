"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { site, navGroups, waLink } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"optometria" | "oftalmologia" | null>(null);

  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("drawer-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("drawer-open");
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header className="hdr-clean-wrap">
        <div className="hdr-clean">
          {/* Botón para abrir el menú lateral desde la izquierda */}
          <button
            type="button"
            className="btn btn--primary btn--sm hdr-btn-menu"
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls="menu-lateral"
            onClick={() => setOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
            <span className="hdr-btn-menu__text">Menú</span>
          </button>

          {/* Logo Oficial Óptica Loja */}
          <Link prefetch={false} href="/" className="hdr-clean__logo" aria-label="Óptica Loja, ir al inicio">
            <Logo height={56} />
          </Link>

          {/* Navegación Desktop (con dropdowns) */}
          <nav className="hdr-desktop-nav" aria-label="Navegación principal">
            {pathname !== "/" && (
              <Link prefetch={false} href="/" className="hdr-nav-link">
                Inicio
              </Link>
            )}

            <div
              className={`hdr-dropdown ${activeDropdown === "optometria" ? "is-open" : ""}`}
              onMouseEnter={() => setActiveDropdown("optometria")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button type="button" className="hdr-nav-link hdr-dropdown__trigger">
                <span>Optometría</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className="hdr-dropdown__menu">
                <Link prefetch={false} href="/examen-visual-loja" className="hdr-dropdown__item" onClick={() => setActiveDropdown(null)}>Examen Visual Computarizado</Link>
                <Link prefetch={false} href="/terapia-visual-estrabismo-loja" className="hdr-dropdown__item" onClick={() => setActiveDropdown(null)}>Terapia Visual (Estrabismo y Ambliopía)</Link>
                <Link prefetch={false} href="/lentes-de-contacto-loja" className="hdr-dropdown__item" onClick={() => setActiveDropdown(null)}>Adaptación de Lentes de Contacto</Link>
                <Link prefetch={false} href="/baja-vision-loja" className="hdr-dropdown__item" onClick={() => setActiveDropdown(null)}>Baja Visión & Ayudas Ópticas</Link>
              </div>
            </div>

            <Link prefetch={false} href="/lentes-zeiss-loja" className={`hdr-nav-link ${isActive("/lentes-zeiss-loja") ? "is-active" : ""}`}>
              Lentes ZEISS
            </Link>

            <div
              className={`hdr-dropdown ${activeDropdown === "oftalmologia" ? "is-open" : ""}`}
              onMouseEnter={() => setActiveDropdown("oftalmologia")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button type="button" className="hdr-nav-link hdr-dropdown__trigger">
                <span>Oftalmología</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className="hdr-dropdown__menu">
                <Link prefetch={false} href="/centro-oftalmologico-loja" className="hdr-dropdown__item" onClick={() => setActiveDropdown(null)}>Consulta & Atención Oftalmológica</Link>
                <Link prefetch={false} href="/diagnostico-oftalmologico-loja" className="hdr-dropdown__item" onClick={() => setActiveDropdown(null)}>Diagnóstico Tecnológico (Pentacam, OCT)</Link>
                <Link prefetch={false} href="/cirugia-ocular-loja" className="hdr-dropdown__item" onClick={() => setActiveDropdown(null)}>Cirugía Ocular & Láser</Link>
              </div>
            </div>

          </nav>

          {/* Acceso rápido a WhatsApp / Cita */}
          <div className="hdr-clean__actions">
            <a
              className="btn btn--primary btn--sm hdr-clean__cta"
              href={waLink("Hola Óptica Loja, deseo información y agendar una cita.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Agendar Cita</span>
            </a>
          </div>
        </div>
      </header>

      {/* Menú lateral que sale desde la IZQUIERDA */}
      <div 
        className={`drawer-backdrop ${open ? "is-visible" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      
      <aside 
        id="menu-lateral" 
        className={`drawer-left ${open ? "is-open" : ""}`}
        aria-label="Navegación del sitio"
      >
        <div className="drawer-left__header">
          <button
            type="button"
            className="drawer-left__close drawer-left__close--left"
            onClick={() => setOpen(false)}
            aria-label="Cerrar menú"
          >
            ✕
          </button>
          <Link prefetch={false} href="/" onClick={() => setOpen(false)} aria-label="Inicio" className="drawer-left__logo-link">
            <Logo height={44} />
          </Link>
          <div className="drawer-left__close-spacer" aria-hidden="true" />
        </div>

        <div className="drawer-left__body">
          {(() => {
            let remaining = 8;
            const showHome = pathname !== "/";
            if (showHome) remaining -= 1;

            return (
              <>
                {showHome && (
                  <div className="drawer-left__group">
                    <nav className="drawer-left__nav">
                      <Link prefetch={false}
                        href="/"
                        className="drawer-link-item"
                        onClick={() => setOpen(false)}
                      >
                        <span className="drawer-link-item__label">Inicio</span>
                        <span className="drawer-arrow">→</span>
                      </Link>
                    </nav>
                  </div>
                )}

                {navGroups.map((group, idx) => {
                  if (remaining <= 0) return null;
                  const filtered = group.items
                    .filter((n) => n.href !== pathname && n.href !== "/lentes-zeiss-loja")
                    .slice(0, remaining);
                  if (filtered.length === 0) return null;
                  remaining -= filtered.length;

                  return (
                    <div key={idx} className="drawer-left__group">
                      <span className="drawer-left__title">{group.title}</span>
                      <nav className="drawer-left__nav">
                        {filtered.map((n) => (
                          <Link prefetch={false}
                            key={n.href}
                            href={n.href}
                            className={`drawer-link-item ${isActive(n.href) ? "is-active" : ""}`}
                            aria-current={isActive(n.href) ? "page" : undefined}
                            onClick={() => setOpen(false)}
                          >
                            <span className="drawer-link-item__label">{n.label}</span>
                            <span className="drawer-arrow">→</span>
                          </Link>
                        ))}
                      </nav>
                    </div>
                  );
                })}

                {/* Lunas ZEISS al final, con logo y clickeable (solo menú móvil) */}
                <Link
                  prefetch={false}
                  href="/lentes-zeiss-loja"
                  className="drawer-zeiss-card"
                  onClick={() => setOpen(false)}
                >
                  <img
                    src="/images/zeiss-logo.png"
                    alt="ZEISS"
                    className="drawer-zeiss-card__logo"
                  />
                  <span className="drawer-zeiss-card__text">
                    <strong>Lunas ZEISS &amp; Laboratorio</strong>
                    <small>Tecnología ZEISS · Máxima precisión</small>
                  </span>
                  <span className="drawer-arrow">→</span>
                </Link>
              </>
            );
          })()}

          <div className="drawer-left__footer">
            <button
              type="button"
              className="btn btn--primary drawer-btn-book"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(new CustomEvent("optica:open-cita-wizard"));
              }}
            >
              <span>Agendar Cita</span>
            </button>

            <a
              className="btn btn--outline drawer-btn-wa"
              href={waLink("Hola Óptica Loja, quiero agendar una consulta.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} />
              <span>WhatsApp</span>
            </a>

            <div className="drawer-social">
              <span className="drawer-social__title">Síguenos en:</span>
              <div className="drawer-social__icons">
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook de Óptica Loja"
                  className="social-icon-btn social-icon-btn--fb"
                  title="Facebook"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Óptica Loja"
                  className="social-icon-btn social-icon-btn--ig"
                  title="Instagram"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@opticaloja"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok de Óptica Loja"
                  className="social-icon-btn social-icon-btn--tk"
                  title="TikTok"
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
