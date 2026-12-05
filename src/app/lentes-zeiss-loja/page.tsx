import type { Metadata } from "next";
import { preload } from "react-dom";
import { LentesZeissView } from "@/components/LentesZeissView";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Lentes ZEISS en Loja | Precios 2025 y Laboratorio Óptico",
  description:
    "Lista de precios ZEISS Ecuador 2025 actualizada: lunas terminadas desde $43, monofocales desde $93 y progresivos desde $244 por par. Distribuidor autorizado con taller de biselado propio en Loja.",
  path: "/lentes-zeiss-loja",
});

export default function Page() {
  preload("/images/optica-6.jpg", {
    as: "image",
    fetchPriority: "high",
  });
  return <LentesZeissView />;
}
