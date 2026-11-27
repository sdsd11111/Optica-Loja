"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

interface LightboxImage {
  src: string;
  alt?: string;
  title?: string;
}

interface LightboxContextType {
  openLightbox: (image: LightboxImage) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextType | null>(null);

export function useLightbox() {
  const context = useContext(LightboxContext);
  if (!context) {
    throw new Error("useLightbox must be used within a LightboxProvider");
  }
  return context;
}

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [currentImage, setCurrentImage] = useState<LightboxImage | null>(null);

  const openLightbox = useCallback((image: LightboxImage) => {
    setCurrentImage(image);
  }, []);

  const closeLightbox = useCallback(() => {
    setCurrentImage(null);
  }, []);

  // Cerrar con Escape y bloquear scroll del body
  useEffect(() => {
    if (!currentImage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentImage, closeLightbox]);

  // Delegación de eventos global: cualquier imagen con data-lightbox o clase zoomable
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Si el elemento clickeado es una imagen o tiene contenedor con data-lightbox
      const img = target.closest("img[data-lightbox], .lightbox-trigger img, [data-lightbox] img") as HTMLImageElement | null;
      
      if (img && img.src && !img.closest("button") && !img.closest("a:not([data-lightbox])")) {
        const src = img.currentSrc || img.src;
        // Evitar íconos pequeños como badges o logos a menos que se especifique
        if (img.naturalWidth > 60 && img.naturalHeight > 60) {
          openLightbox({
            src,
            alt: img.alt || "Imagen ampliada Óptica Loja",
            title: img.title || img.alt || "",
          });
        }
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, [openLightbox]);

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}
      {currentImage && (
        <div
          className="global-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Visor de imagen ampliada"
          onClick={closeLightbox}
        >
          <div className="global-lightbox-container" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="global-lightbox-close"
              onClick={closeLightbox}
              aria-label="Cerrar visor"
            >
              ✕
            </button>
            <div className="global-lightbox-frame">
              <img
                src={currentImage.src}
                alt={currentImage.alt || "Imagen ampliada"}
                className="global-lightbox-img"
              />
            </div>
            {currentImage.alt && (
              <p className="global-lightbox-caption">{currentImage.alt}</p>
            )}
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
