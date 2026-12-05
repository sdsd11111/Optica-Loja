import type { Metadata } from "next";
import { preload } from "react-dom";
import { CentroOftalmologicoView } from "@/components/CentroOftalmologicoView";
import { buildMeta } from "@/lib/seo";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export const metadata: Metadata = buildMeta({
  title: "Centro Oftalmológico y Quirófano en Loja | Óptica Loja",
  description:
    "Centro oftalmológico en Loja: Dra. Rosemary Guamán y Dr. Víctor Lomas. Cirugía ocular, quirófano propio, tratamiento de glaucoma, cataratas y retina con Pentacam y OCT.",
  path: "/centro-oftalmologico-loja",
});

export default function Page() {
  preload(heroSrc("/centro-oftalmologico/lomas-cirugia", 960), {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: heroSrcSet("/centro-oftalmologico/lomas-cirugia", [480, 720, 960]),
    imageSizes: SERVICE_HERO_SIZES,
  });
  return <CentroOftalmologicoView />;
}
