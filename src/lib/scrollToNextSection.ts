/**
 * Desplaza la página desde el primer hero hacia la siguiente sección real.
 * En las páginas de servicio salta también la tarjeta de título que forma
 * parte del hero (imagen + strip) para no quedar a medio camino.
 */
export function scrollToNextSection() {
  const main = document.querySelector<HTMLElement>("main");
  const hero = main?.querySelector<HTMLElement>("section");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

  if (!hero) {
    window.scrollBy({ top: window.innerHeight * 0.85, behavior });
    return;
  }

  let next = hero.nextElementSibling as HTMLElement | null;
  while (next && next.matches(".service-strip-container, .has-strip-container")) {
    next = next.nextElementSibling as HTMLElement | null;
  }

  const header = document.querySelector<HTMLElement>(".hdr-clean-wrap");
  const headerH = header ? header.getBoundingClientRect().height : 0;
  const offset = headerH + 16;

  const top = next
    ? next.getBoundingClientRect().top + window.scrollY - offset
    : hero.getBoundingClientRect().bottom + window.scrollY - offset;

  window.scrollTo({ top: Math.max(0, top), behavior });
}
