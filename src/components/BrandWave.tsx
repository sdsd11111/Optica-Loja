/**
 * BrandWave — Separador de sección con la onda corporativa doble de Óptica Loja.
 * Replica el elemento gráfico identitario del Manual de Marca (azul turquesa #27a9e1 + gris #58585b).
 *
 * Props:
 *  - flip:      Invierte verticalmente para usarlo al final de una sección (onda que sube)
 *  - fromColor: Color de fondo de la sección superior (para transición limpia)
 *  - toColor:   Color de fondo de la sección inferior
 */

export function BrandWave({
  flip = false,
  fromColor = "transparent",
  toColor = "transparent",
}: {
  flip?: boolean;
  fromColor?: string;
  toColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        lineHeight: 0,
        overflow: "hidden",
        background: flip ? toColor : fromColor,
        transform: flip ? "scaleY(-1)" : "none",
      }}
    >
      <svg
        viewBox="0 0 1440 72"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "auto", display: "block" }}
      >
        {/* Capa gris corporativa — fondo */}
        <path
          d="M0,48 C240,8 480,64 720,36 C960,8 1200,56 1440,24 L1440,72 L0,72 Z"
          fill="#58585b"
          opacity="0.12"
        />
        {/* Capa azul turquesa — primer plano */}
        <path
          d="M0,56 C320,16 640,72 960,40 C1120,24 1300,52 1440,32 L1440,72 L0,72 Z"
          fill="#27a9e1"
          opacity="0.50"
        />
        {/* Línea blanca delgada — acento de brillo */}
        <path
          d="M0,60 C320,20 640,76 960,44 C1120,28 1300,56 1440,36"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}

