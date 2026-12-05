"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * ScrollReveal — Motor único de entrada para [data-reveal] y [data-reveal-stagger].
 * Se reinicia automáticamente en cada cambio de ruta (usePathname) sin
 * necesidad de MutationObserver global.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const SELECTOR = "[data-reveal], [data-reveal-stagger]";
    const timers: number[] = [];

    // El script de arranque de layout.tsx es quien hace la primera entrada
    // (después del primer paint). Hasta que termine, no adelantamos reveals:
    // así el efecto no se pierde cuando la hidratación llega antes del paint.
    const isReady = () =>
      (window as Window & { __opticaRevealReady?: boolean }).__opticaRevealReady === true;

    function revealElement(el: Element, boot = false) {
      if (!isReady()) return;
      if (el.getAttribute("data-revealed") === "true") return;

      const apply = () => {
        if (boot) {
          const dir = el.getAttribute("data-reveal") || "stagger";
          el.setAttribute("data-reveal-boot", dir);
        }
        el.setAttribute("data-revealed", "true");
      };

      const delay = Number((el as HTMLElement).dataset.revealDelay ?? 0);
      if (delay > 0) {
        const t = window.setTimeout(apply, delay);
        timers.push(t);
      } else {
        apply();
      }
    }

    const isMobile = window.innerWidth <= 768;
    // En móvil el bloque debe entrar bastante más arriba del borde inferior:
    // así el efecto se ve cuando la sección ya está a la vista, no antes.
    const triggerRatio = isMobile ? 0.65 : 0.88;
    const rootMargin = isMobile ? "0px 0px -35% 0px" : "0px 0px -12% 0px";
    const threshold = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!isReady()) return;
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    // Registra todos los bloques desde el inicio. Así el observer no depende
    // de que el primer barrido llegue después del script de arranque.
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (el.getAttribute("data-revealed") !== "true") observer.observe(el);
    });

    let initialScanDone = false;
    const scan = (withInitialDelay: boolean) => {
      if (!isReady()) return;
      if (withInitialDelay && initialScanDone) return;
      if (withInitialDelay) initialScanDone = true;
      document.querySelectorAll(`${SELECTOR}`).forEach((el, idx) => {
        if (el.getAttribute("data-revealed") === "true") return;
        const rect = el.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * triggerRatio && rect.bottom > 0;
        if (inView) {
          if (withInitialDelay) {
            const baseDelay = Number((el as HTMLElement).dataset.revealDelay ?? 0);
            const stagger = Math.min(idx * 55, 220);
            const t = window.setTimeout(() => revealElement(el, true), baseDelay + stagger + 35);
            timers.push(t);
          } else {
            revealElement(el);
          }
          observer.unobserve(el);
        } else {
          observer.observe(el);
        }
      });
    };

    const rafId = window.requestAnimationFrame(() => scan(true));

    // Cuando el script de arranque termina, hacemos un barrido por si quedó
    // algún bloque visible que no alcanzó a marcarse (contenido en streaming).
    const onReady = () => scan(true);
    window.addEventListener("optica:reveal-ready", onReady);

    // Respaldo para contenido que no alcanzó a observarse. Antes se ejecutaba
    // querySelectorAll + getBoundingClientRect en CADA evento de scroll y
    // touchmove (dos veces por frame en móvil). Ahora se agrupa en un rAF y
    // se limita a un barrido cada 200 ms. El IntersectionObserver sigue siendo
    // el mecanismo principal de revelado.
    let scrollRaf = 0;
    let lastScrollScan = 0;

    const onScroll = () => {
      if (!isReady() || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const now = performance.now();
        if (now - lastScrollScan < 200) return;
        lastScrollScan = now;
        document
          .querySelectorAll("[data-reveal]:not([data-revealed='true']), [data-reveal-stagger]:not([data-revealed='true'])")
          .forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * triggerRatio && rect.bottom > 0) {
              revealElement(el);
              observer.unobserve(el);
            }
          });
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    // Respaldo de arranque: espera a que el script de boot marque el documento
    // como listo y hace UN solo barrido inicial (con animación de entrada).
    let readyTimer = 0;
    const ensureReady = () => {
      if (isReady()) {
        scan(true);
        return;
      }
      readyTimer = window.setTimeout(ensureReady, 100);
    };
    readyTimer = window.setTimeout(ensureReady, 100);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(scrollRaf);
      window.clearTimeout(readyTimer);
      observer.disconnect();
      window.removeEventListener("optica:reveal-ready", onReady);
      window.removeEventListener("scroll", onScroll);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pathname]);

  return null;
}
