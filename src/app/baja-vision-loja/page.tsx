import type { Metadata } from "next";
import { preload } from "react-dom";
import { BajaVisionView } from "@/components/BajaVisionView";
import { buildMeta } from "@/lib/seo";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export const metadata: Metadata = buildMeta({
  title: "Baja Visión y Ayudas Ópticas en Loja | Óptica Loja",
  description:
    "Rehabilitación de baja visión en Loja: lupas iluminadas LED, sistemas telescópicos, filtros terapéuticos y recuperación del remanente visual para adultos mayores.",
  path: "/baja-vision-loja",
});

export default function Page() {
  preload(heroSrc("/baja-vision/hero-baja-vision"), {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: heroSrcSet("/baja-vision/hero-baja-vision"),
    imageSizes: SERVICE_HERO_SIZES,
  });
  return <BajaVisionView />;
}
