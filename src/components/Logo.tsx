"use client";

export function Logo({
  height = 48,
  variant = "color",
}: {
  height?: number;
  variant?: "color" | "white";
}) {
  // Versión optimizada a 520×180 (WebP). Antes se servía un PNG de 869×300
  // que pesaba 65 KB; ahora ~21 KB con la misma nitidez visual.
  const src =
    variant === "white" ? "/logo-optica-blanco-520.webp" : "/logo-optica-oficial-520.webp";
  return (
    <div className="logo-brand flex items-center justify-center">
      <img
        src={src}
        alt="Óptica Loja — ¡Lo mejor para tus ojos!"
        width={520}
        height={180}
        decoding="async"
        style={{
          height: `${height}px`,
          width: "auto",
          display: "block",
        }}
        className="logo-img"
      />
    </div>
  );
}
