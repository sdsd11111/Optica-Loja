import type { Metadata } from "next";
import { CentroOftalmologicoView } from "@/components/CentroOftalmologicoView";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Centro Oftalmológico y Quirófano en Loja | Óptica Loja",
  description:
    "Centro oftalmológico en Loja: Dra. Rosemary Guamán y Dr. Víctor Lomas. Cirugía ocular, quirófano propio, tratamiento de glaucoma, cataratas y retina con Pentacam y OCT.",
  path: "/centro-oftalmologico-loja",
});

export default function Page() {
  return <CentroOftalmologicoView />;
}
