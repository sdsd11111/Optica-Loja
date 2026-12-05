/**
 * Tres flechas finas que parpadean y avanzan en cascada.
 * Variante "inline": junto a la barra de horario (desktop).
 * Variante "band": repartidas en 3 columnas debajo de la barra de confianza (móvil).
 */
export function ScrollArrows({ variant = "inline" }: { variant?: "inline" | "band" }) {
  return (
    <span className={`scroll-arrows scroll-arrows--${variant}`} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <svg
          key={i}
          className="scroll-arrows__item"
          width="14"
          height="24"
          viewBox="0 0 14 24"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Contorno oscuro muy sutil: hace que el celeste se lea sobre la foto */}
          <g stroke="rgba(3, 42, 67, 0.55)" strokeWidth="5">
            <path d="M7 3v13" />
            <polyline points="2.5 11.5 7 16 11.5 11.5" />
          </g>
          <g stroke="currentColor" strokeWidth="3">
            <path d="M7 3v13" />
            <polyline points="2.5 11.5 7 16 11.5 11.5" />
          </g>
        </svg>
      ))}
    </span>
  );
}
