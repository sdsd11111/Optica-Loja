import type { Metadata } from "next";
import { TerapiaVisualView } from "@/components/TerapiaVisualView";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Terapia Visual para Estrabismo y Ambliopía en Loja | Óptica Loja",
  description:
    "Único centro especializado en terapia visual en Loja: corrección de estrabismo, ojo vago (ambliopía) y fatiga visual escolar mediante entrenamiento neuromuscular.",
  path: "/terapia-visual-estrabismo-loja",
});

export default function Page() {
  return <TerapiaVisualView />;
}
