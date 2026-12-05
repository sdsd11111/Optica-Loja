import type { Metadata } from "next";
import { preload } from "react-dom";
import { LentesContactoView } from "@/components/LentesContactoView";
import { buildMeta } from "@/lib/seo";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export const metadata: Metadata = buildMeta({
  title: "Lentes de Contacto en Loja | Graduados, Tóricos y Queratocono",
  description:
    "Adaptación profesional de lentes de contacto en Loja: lentes blandos, tóricos para astigmatismo, multifocales, rígidos para queratocono y lentes de color.",
  path: "/lentes-de-contacto-loja",
});

export default function Page() {
  preload(heroSrc("/lentes-de-contacto/hero-lentes-contacto"), {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: heroSrcSet("/lentes-de-contacto/hero-lentes-contacto"),
    imageSizes: SERVICE_HERO_SIZES,
  });
  return <LentesContactoView />;
}
