"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { navGroups, waLink } from "@/lib/site";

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
    return () => {
      document.body.style.overflow = "";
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
                    .filter((n) => n.href !== pathname)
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
              </>
            );
          })()}

          <div className="drawer-left__footer">
            <a
              className="btn btn--primary drawer-btn-wa"
              href={waLink("Hola Óptica Loja, quiero agendar una consulta.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Agendar por WhatsApp</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
