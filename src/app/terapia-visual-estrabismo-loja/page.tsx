import type { Metadata } from "next";
import { preload } from "react-dom";
import { TerapiaVisualView } from "@/components/TerapiaVisualView";
import { buildMeta } from "@/lib/seo";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export const metadata: Metadata = buildMeta({
  title: "Terapia Visual para Estrabismo y Ambliopía en Loja | Óptica Loja",
  description:
    "Único centro especializado en terapia visual en Loja: corrección de estrabismo, ojo vago (ambliopía) y fatiga visual escolar mediante entrenamiento neuromuscular.",
  path: "/terapia-visual-estrabismo-loja",
});

export default function Page() {
  preload(heroSrc("/terapia-visual/hero-terapia-visual"), {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: heroSrcSet("/terapia-visual/hero-terapia-visual"),
    imageSizes: SERVICE_HERO_SIZES,
  });
  return <TerapiaVisualView />;
}
