"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { scrollToNextSection } from "@/lib/scrollToNextSection";
import { ScrollArrows } from "./ScrollArrows";

/**
 * HeroScrollCue — flecha de "seguir explorando" anclada al borde inferior del
 * primer hero de la página. Acompaña al hero al hacer scroll y desaparece al
 * pasar a la siguiente sección.
 *
 * En el Home de escritorio la flecha vive en una franja propia después de la
 * barra de confianza (ver HeroSlider), por eso aquí se oculta en ese caso.
 */
export function HeroScrollCue() {
  const pathname = usePathname();
  const cueRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    cueRef.current?.classList.remove("is-visible");

    const findTarget = () => {
      const main = document.querySelector<HTMLElement>("main");
      const hero = main?.querySelector<HTMLElement>("section");
      if (!hero) return null;

      // El Home ya tiene sus propias 3 flechas (desktop y móvil).
      if (hero.classList.contains("hs-split")) return null;

      return { hero, target: hero };
    };

    const measure = () => {
      rafRef.current = null;
      if (cancelled) return;

      const cue = cueRef.current;
      if (!cue) return;

      const found = findTarget();
      if (!found) {
        cue.classList.remove("is-visible");
        cue.tabIndex = -1;
        return;
      }

      const { hero, target } = found;
      if (hero.offsetHeight < 220) {
        cue.classList.remove("is-visible");
        cue.tabIndex = -1;
        return;
      }

      // Posición en coordenadas del DOCUMENTO: la flecha queda fija respecto
      // al hero y se va con la página al hacer scroll. No se recalcula en cada
      // scroll (eso era lo que la hacía “correrse” y verse rara).
      const rect = target.getBoundingClientRect();
      const top = rect.bottom + window.scrollY - 18;
      const left = rect.left + window.scrollX + rect.width / 2;
      const visible = hero.offsetHeight >= 220;

      cue.style.top = `${top}px`;
      cue.style.left = `${left}px`;
      cue.classList.toggle("is-visible", visible);
      cue.tabIndex = visible ? 0 : -1;
    };

    const schedule = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(measure);
    };

    schedule();
    const retry = window.setTimeout(schedule, 300);

    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule, { once: true });
    document.fonts?.ready.then(schedule).catch(() => undefined);

    return () => {
      cancelled = true;
      window.clearTimeout(retry);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <button
      ref={cueRef}
      type="button"
      className="hero-scroll-cue"
      onClick={scrollToNextSection}
      aria-label="Ir a la siguiente sección"
      tabIndex={-1}
    >
      <ScrollArrows variant="inline" />
    </button>
  );
}
