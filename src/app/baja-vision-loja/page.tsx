import type { Metadata } from "next";
import { BajaVisionView } from "@/components/BajaVisionView";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Baja Visión y Ayudas Ópticas en Loja | Óptica Loja",
  description:
    "Rehabilitación de baja visión en Loja: lupas iluminadas LED, sistemas telescópicos, filtros terapéuticos y recuperación del remanente visual para adultos mayores.",
  path: "/baja-vision-loja",
});

export default function Page() {
  return <BajaVisionView />;
}
