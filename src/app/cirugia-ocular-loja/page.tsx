import type { Metadata } from "next";
import { preload } from "react-dom";
import { CirugiaOcularView } from "@/components/CirugiaOcularView";
import { SERVICE_HERO_SIZES, heroSrc, heroSrcSet } from "@/lib/heroImages";

export const metadata: Metadata = {
  title: "Cirugía Ocular en Loja | Catarata, Pterigión, Glaucoma y Láser",
  description:
    "Cirugía ocular especializada en Loja: facoemulsificación de catarata, cirugía de pterigión, YAG láser para glaucoma, crosslinking para queratocono y excimer láser. Quirófano propio y respaldo diagnóstico con Pentacam HR y OCT.",
  alternates: {
    canonical: "/cirugia-ocular-loja",
  },
  openGraph: {
    title: "Cirugía Ocular en Loja | Catarata, Pterigión, Glaucoma y Láser",
    description:
      "Procedimientos oftalmológicos de alta precisión en Loja: catarata por facoemulsificación, pterigión, YAG láser, crosslinking y excimer láser.",
    url: "/cirugia-ocular-loja",
    type: "website",
    images: [
      {
        url: "/images/Home/servicio-oftalmologico.jpg",
        width: 1200,
        height: 630,
        alt: "Cirugía Ocular Especializada en Óptica Loja",
      },
    ],
  },
};

export default function CirugiaOcularPage() {
  preload(heroSrc("/centro-oftalmologico/quirofano-cirugia-ocular"), {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: heroSrcSet("/centro-oftalmologico/quirofano-cirugia-ocular"),
    imageSizes: SERVICE_HERO_SIZES,
  });
  return <CirugiaOcularView />;
}
