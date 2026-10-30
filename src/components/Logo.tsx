"use client";

export function Logo({
  height = 48,
  variant = "color",
}: {
  height?: number;
  variant?: "color" | "white";
}) {
  const src =
    variant === "white" ? "/logo-optica-blanco.png" : "/logo-optica-oficial.png";
  return (
    <div className="logo-brand flex items-center justify-center">
      <img
        src={src}
        alt="Óptica Loja – ¡Lo mejor para tus ojos!"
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

