/**
 * Utilidades para las imágenes hero de las páginas de servicio.
 * Los originales medían 2368×1776 (230–330 KB); estas variantes permiten
 * que el móvil descargue ~35–60 KB y que la imagen llegue junto con el hero.
 */
export const SERVICE_HERO_SIZES =
  "(max-width: 768px) calc(100vw - 2.5rem), (max-width: 1200px) 45vw, 540px";

export function heroSrcSet(
  base: string,
  widths: number[] = [480, 720, 1080, 1440]
) {
  return widths.map((width) => `${base}-${width}.webp ${width}w`).join(", ");
}

export function heroSrc(base: string, fallbackWidth = 1080) {
  return `${base}-${fallbackWidth}.webp`;
}
