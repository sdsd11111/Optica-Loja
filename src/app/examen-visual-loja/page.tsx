import type { Metadata } from "next";
import { ExamenVisualView } from "@/components/ExamenVisualView";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Examen Visual Computarizado en Loja | Óptica Loja",
  description:
    "Examen visual computarizado en Loja: refracción con autorrefractómetro digital y foróptero, evaluación binocular, descarte preventivo y entrega de receta médica clara.",
  path: "/examen-visual-loja",
});

export default function Page() {
  return <ExamenVisualView />;
}
