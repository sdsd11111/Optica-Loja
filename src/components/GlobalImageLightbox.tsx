"use client";

import { useEffect, useState, useCallback } from "react";

/**
 * GlobalImageLightbox — permite ampliar cualquier imagen informativa al hacer clic,
 * sin interferir con enlaces (<a>), botones (<button>) ni iconos/logos pequeños.
 */
export function GlobalImageLightbox() {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string } | null>(null);

  const close = useCallback(() => setLightboxImg(null), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.tagName !== "IMG") return;

      const img = target as HTMLImageElement;
      // No interceptar si ya hay un modal/lightbox abierto, ni dentro de enlaces/botones/nav/footer
      if (document.querySelector('[role="dialog"]')) return;
      if (img.closest("a, button, .navbar, .ftr, .lz-lightbox-backdrop, .global-lightbox-backdrop")) return;
      if (img.clientWidth < 120 && img.clientHeight < 120) return;

      const src = img.currentSrc || img.src;
      if (!src) return;

      setLightboxImg({ src, alt: img.alt || "Imagen ampliada" });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!lightboxImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxImg, close]);

  if (!lightboxImg) return null;

  return (
    <div
      className="global-lightbox-backdrop"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Vista ampliada de imagen"
    >
      <button
        type="button"
        className="global-lightbox-close"
        onClick={close}
        aria-label="Cerrar imagen ampliada"
      >
        ✕
      </button>
      <img
        src={lightboxImg.src}
        alt={lightboxImg.alt}
        className="global-lightbox-img"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}
