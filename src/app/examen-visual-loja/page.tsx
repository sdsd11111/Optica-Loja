import type { Metadata } from "next";
import { preload } from "react-dom";
import { ExamenVisualView } from "@/components/ExamenVisualView";
import { buildMeta } from "@/lib/seo";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export const metadata: Metadata = buildMeta({
  title: "Examen Visual Computarizado en Loja | Óptica Loja",
  description:
    "Examen visual computarizado en Loja: refracción con autorrefractómetro digital y foróptero, evaluación binocular, descarte preventivo y entrega de receta médica clara.",
  path: "/examen-visual-loja",
});

export default function Page() {
  preload(heroSrc("/examen-visual/hero-examen-visual"), {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: heroSrcSet("/examen-visual/hero-examen-visual"),
    imageSizes: SERVICE_HERO_SIZES,
  });
  return <ExamenVisualView />;
}
